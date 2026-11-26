const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const jwt = require('jsonwebtoken');

const ResumeAnalysis = require('../models/ResumeAnalysis');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

const NLP_SERVICE_URL = process.env.NLP_SERVICE_URL || 'http://127.0.0.1:8005';

const ROLE_REQUIREMENTS = {
    'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
    'Backend Developer': ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'Git'],
    'Full Stack Developer': ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
    'Software Engineer': ['Python', 'Java', 'Data Structures and Algorithms', 'DBMS', 'Operating Systems', 'Git'],
    'Data Analyst': ['Python', 'SQL', 'Excel', 'Statistics', 'Data Visualization'],
    'Data Scientist': ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Data Visualization'],
    'Machine Learning Engineer': ['Python', 'Machine Learning', 'SQL', 'Data Structures and Algorithms'],
    'DevOps Engineer': ['Linux', 'Git', 'Docker', 'AWS', 'Python', 'CI/CD']
};

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === 'application/pdf' &&
            file.originalname.toLowerCase().endsWith('.pdf')
        ) {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed.'));
        }
    }
});

const getOptionalUserId = (req) => {
    try {
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            const token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            return decoded.id || null;
        }
    } catch {
        return null;
    }
    return null;
};

// GET /api/resume/roles - List supported target job roles and required skills
router.get('/roles', (req, res) => {
    const roles = Object.entries(ROLE_REQUIREMENTS).map(([role, skills]) => ({
        role,
        requiredSkills: skills
    }));

    return res.status(200).json({
        success: true,
        total: roles.length,
        roles
    });
});

// GET /api/resume/history - Get saved resume analyses for logged-in user
router.get('/history', protect, async (req, res) => {
    try {
        const analyses = await ResumeAnalysis.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(25)
            .lean();

        return res.status(200).json({
            success: true,
            total: analyses.length,
            analyses
        });
    } catch (error) {
        console.error('Resume History Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to load resume analysis history.'
        });
    }
});

// POST /api/resume/extract-text - Proxy raw PDF text extraction to Python NLP service
router.post('/extract-text', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF resume.'
            });
        }

        const formData = new FormData();
        formData.append('file', req.file.buffer, {
            filename: req.file.originalname,
            contentType: 'application/pdf'
        });

        const response = await axios.post(
            `${NLP_SERVICE_URL}/extract-text`,
            formData,
            {
                headers: formData.getHeaders(),
                maxBodyLength: 11 * 1024 * 1024,
                timeout: 60000
            }
        );

        return res.status(200).json(response.data);
    } catch (error) {
        console.error('Extract text error:', error.response?.data || error.message);
        return res.status(error.response?.status || 500).json({
            success: false,
            message: error.response?.data?.detail || error.message || 'Text extraction failed.'
        });
    }
});

// POST /api/resume/extract-skills - Proxy skill extraction from text to Python NLP service
router.post('/extract-skills', async (req, res) => {
    try {
        const { text } = req.body || {};
        if (!text || !String(text).trim()) {
            return res.status(400).json({
                success: false,
                message: 'Resume text cannot be empty.'
            });
        }

        const response = await axios.post(
            `${NLP_SERVICE_URL}/extract-skills`,
            { text },
            { timeout: 60000 }
        );

        return res.status(200).json(response.data);
    } catch (error) {
        console.error('Extract skills error:', error.response?.data || error.message);
        return res.status(error.response?.status || 500).json({
            success: false,
            message: error.response?.data?.detail || error.message || 'Skill extraction failed.'
        });
    }
});

// POST /api/resume/analyze - Analyze uploaded resume against selected job role
router.post('/analyze', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a PDF resume.'
            });
        }

        const jobRole = req.body.job_role;

        if (!jobRole) {
            return res.status(400).json({
                success: false,
                message: 'Please select a job role.'
            });
        }

        const formData = new FormData();
        formData.append('file', req.file.buffer, {
            filename: req.file.originalname,
            contentType: 'application/pdf'
        });
        formData.append('job_role', jobRole);

        const response = await axios.post(
            `${NLP_SERVICE_URL}/analyze-resume`,
            formData,
            {
                headers: formData.getHeaders(),
                maxBodyLength: 11 * 1024 * 1024,
                timeout: 60000
            }
        );

        const data = response.data;
        const userId = getOptionalUserId(req);

        // Save analysis metadata if DB is connected (non-blocking)
        try {
            await ResumeAnalysis.create({
                user: userId,
                filename: data.filename || req.file.originalname,
                totalPages: data.total_pages || 1,
                jobRole: data.job_match?.job_role || jobRole,
                totalSkills: data.total_skills || 0,
                skills: data.skills || {},
                matchPercentage: data.job_match?.match_percentage || 0,
                matchedSkills: data.job_match?.matched_skills || [],
                missingSkills: data.job_match?.missing_skills || []
            });
        } catch (saveError) {
            console.warn('Resume analysis persistence skipped:', saveError.message);
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error(
            'Resume analysis error:',
            error.response?.data || error.message
        );

        return res.status(error.response?.status || 500).json({
            success: false,
            message:
                error.response?.data?.detail ||
                error.message ||
                'Resume analysis failed.'
        });
    }
});

// Handle upload errors
router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message:
                error.code === 'LIMIT_FILE_SIZE'
                    ? 'File size must not exceed 10 MB.'
                    : error.message
        });
    }

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    next();
});

module.exports = router;
