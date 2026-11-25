
const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');

const router = express.Router();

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

// Analyze uploaded resume against selected job role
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

        // Prepare PDF and job role for Python FastAPI
        const formData = new FormData();

        formData.append(
            'file',
            req.file.buffer,
            {
                filename: req.file.originalname,
                contentType: 'application/pdf'
            }
        );

        formData.append('job_role', jobRole);

        // Forward request to Python NLP service
        const response = await axios.post(
            'http://127.0.0.1:8000/analyze-resume',
            formData,
            {
                headers: formData.getHeaders(),
                maxBodyLength: 11 * 1024 * 1024,
                timeout: 60000
            }
        );

        return res.status(200).json(response.data);

    } catch (error) {

        console.error(
            'Resume analysis error:',
            error.response?.data || error.message
        );

        return res.status(
            error.response?.status || 500
        ).json({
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
