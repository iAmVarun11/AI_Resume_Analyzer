const express = require('express');
const jwt = require('jsonwebtoken');

const Job = require('../models/Job');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

const DEFAULT_JOBS = [
    {
        title: 'Frontend Developer (React)',
        company: 'CareerLens Labs',
        location: 'Remote',
        employmentType: 'Full-time',
        jobRole: 'Frontend Developer',
        description: 'Build accessible, responsive web interfaces using React.js, modern JavaScript, HTML5, CSS3, and Git.',
        requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Git'],
        experienceLevel: '0-2 years',
        salaryRange: '$70k - $95k'
    },
    {
        title: 'Backend Node.js Engineer',
        company: 'CloudScale Systems',
        location: 'Hybrid',
        employmentType: 'Full-time',
        jobRole: 'Backend Developer',
        description: 'Design scalable REST APIs and data models with Node.js, Express.js, MongoDB, and SQL.',
        requiredSkills: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'Git'],
        experienceLevel: '1-3 years',
        salaryRange: '$80k - $110k'
    },
    {
        title: 'Full Stack Web Developer',
        company: 'NovaTech Digital',
        location: 'Remote',
        employmentType: 'Full-time',
        jobRole: 'Full Stack Developer',
        description: 'Develop end-to-end features across React.js frontends and Node.js/Express/MongoDB backends.',
        requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
        experienceLevel: '1-3 years',
        salaryRange: '$85k - $120k'
    },
    {
        title: 'Software Engineer',
        company: 'Vertex Core',
        location: 'Bengaluru / Remote',
        employmentType: 'Full-time',
        jobRole: 'Software Engineer',
        description: 'Solve core engineering problems using Python, Java, Data Structures and Algorithms, DBMS, and Operating Systems.',
        requiredSkills: ['Python', 'Java', 'Data Structures and Algorithms', 'DBMS', 'Operating Systems', 'Git'],
        experienceLevel: '0-2 years',
        salaryRange: '$75k - $105k'
    },
    {
        title: 'Product & Data Analyst',
        company: 'InsightGrid Analytics',
        location: 'Remote',
        employmentType: 'Full-time',
        jobRole: 'Data Analyst',
        description: 'Analyze product metrics, build dashboards, and run statistical reporting using Python, SQL, and Excel.',
        requiredSkills: ['Python', 'SQL', 'Excel', 'Statistics', 'Data Visualization'],
        experienceLevel: '0-2 years',
        salaryRange: '$65k - $90k'
    },
    {
        title: 'Data Scientist',
        company: 'MetricMind AI',
        location: 'Hybrid',
        employmentType: 'Full-time',
        jobRole: 'Data Scientist',
        description: 'Build predictive models and uncover insights from structured and unstructured datasets.',
        requiredSkills: ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Data Visualization'],
        experienceLevel: '1-4 years',
        salaryRange: '$95k - $135k'
    },
    {
        title: 'Machine Learning Engineer',
        company: 'DeepSignal Studio',
        location: 'Remote',
        employmentType: 'Full-time',
        jobRole: 'Machine Learning Engineer',
        description: 'Productionize NLP and ML pipelines using Python, Machine Learning, SQL, and strong algorithmic foundations.',
        requiredSkills: ['Python', 'Machine Learning', 'SQL', 'Data Structures and Algorithms'],
        experienceLevel: '1-3 years',
        salaryRange: '$105k - $145k'
    },
    {
        title: 'DevOps & Cloud Engineer',
        company: 'InfraPulse',
        location: 'Remote',
        employmentType: 'Full-time',
        jobRole: 'DevOps Engineer',
        description: 'Automate CI/CD pipelines, containerized workloads, and AWS infrastructure on Linux.',
        requiredSkills: ['Linux', 'Git', 'Docker', 'AWS', 'Python', 'CI/CD'],
        experienceLevel: '1-3 years',
        salaryRange: '$90k - $125k'
    }
];

const normalizeSkill = (skill) => {
    const cleaned = String(skill || '').toLowerCase().trim();
    const aliases = {
        'react.js': 'react',
        react: 'react',
        'node.js': 'node',
        node: 'node',
        'express.js': 'express',
        express: 'express',
        'data structures and algorithms': 'dsa',
        'data structures': 'dsa',
        mysql: 'sql',
        postgresql: 'sql',
        sql: 'sql'
    };
    return aliases[cleaned] || cleaned;
};

const flattenSkills = (skillsInput) => {
    if (!skillsInput) return [];
    if (Array.isArray(skillsInput)) {
        return skillsInput.map((s) => String(s).trim()).filter(Boolean);
    }
    if (typeof skillsInput === 'object') {
        return Object.values(skillsInput)
            .flat()
            .map((s) => String(s).trim())
            .filter(Boolean);
    }
    if (typeof skillsInput === 'string') {
        return skillsInput
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
    }
    return [];
};

const ensureDefaultJobs = async () => {
    const count = await Job.countDocuments();
    if (count === 0) {
        await Job.insertMany(DEFAULT_JOBS);
    }
};

const rankJobsForSkills = (jobs, rawSkills, preferredRole) => {
    const normalizedUserSkills = new Set(rawSkills.map(normalizeSkill));

    return jobs
        .map((job) => {
            const required = job.requiredSkills || [];
            const matchedSkills = [];
            const missingSkills = [];

            for (const reqSkill of required) {
                if (normalizedUserSkills.has(normalizeSkill(reqSkill))) {
                    matchedSkills.push(reqSkill);
                } else {
                    missingSkills.push(reqSkill);
                }
            }

            const baseMatch =
                required.length > 0
                    ? Math.round((matchedSkills.length / required.length) * 100)
                    : 0;
            const roleBonus =
                preferredRole &&
                job.jobRole.toLowerCase() === preferredRole.toLowerCase()
                    ? 5
                    : 0;

            return {
                ...job,
                matchPercentage: baseMatch,
                matchedSkills,
                missingSkills,
                _rankScore: baseMatch + roleBonus
            };
        })
        .sort((a, b) => b._rankScore - a._rankScore)
        .map(({ _rankScore, ...job }) => job);
};

// GET /api/jobs - List active jobs with optional filters
router.get('/', async (req, res) => {
    try {
        await ensureDefaultJobs();

        const { jobRole, skill, search, includeInactive } = req.query;
        const query = {};

        if (includeInactive !== 'true') {
            query.isActive = true;
        }
        if (jobRole) {
            query.jobRole = { $regex: jobRole.trim(), $options: 'i' };
        }
        if (skill) {
            query.requiredSkills = { $regex: skill.trim(), $options: 'i' };
        }
        if (search) {
            const regex = new RegExp(search.trim(), 'i');
            query.$or = [
                { title: regex },
                { company: regex },
                { jobRole: regex },
                { description: regex }
            ];
        }

        const jobs = await Job.find(query).sort({ createdAt: -1 }).lean();

        return res.status(200).json({
            success: true,
            total: jobs.length,
            jobs
        });
    } catch (error) {
        console.error('Fetch Jobs Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch job listings.'
        });
    }
});

// GET /api/jobs/recommendations - Recommend jobs via query skills or latest user analysis
router.get('/recommendations', async (req, res) => {
    try {
        await ensureDefaultJobs();

        let skills = flattenSkills(req.query.skills);
        let jobRole = req.query.jobRole || '';

        if (
            skills.length === 0 &&
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            try {
                const token = req.headers.authorization.split(' ')[1];
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                const latestAnalysis = await ResumeAnalysis.findOne({
                    user: decoded.id
                })
                    .sort({ createdAt: -1 })
                    .lean();

                if (latestAnalysis) {
                    skills = flattenSkills(latestAnalysis.skills);
                    if (!jobRole) jobRole = latestAnalysis.jobRole;
                }
            } catch {
                // Ignore invalid optional token and continue with public recommendations
            }
        }

        const jobs = await Job.find({ isActive: true }).lean();
        const recommendations = rankJobsForSkills(jobs, skills, jobRole);

        return res.status(200).json({
            success: true,
            total: recommendations.length,
            jobRole: jobRole || null,
            skillsUsed: skills,
            recommendations
        });
    } catch (error) {
        console.error('Job Recommendations Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to load job recommendations.'
        });
    }
});

// POST /api/jobs/recommendations - Recommend jobs from analyzed skills payload
router.post('/recommendations', async (req, res) => {
    try {
        await ensureDefaultJobs();

        const { skills, jobRole } = req.body || {};
        const parsedSkills = flattenSkills(skills);
        const jobs = await Job.find({ isActive: true }).lean();
        const recommendations = rankJobsForSkills(jobs, parsedSkills, jobRole);

        return res.status(200).json({
            success: true,
            total: recommendations.length,
            jobRole: jobRole || null,
            skillsUsed: parsedSkills,
            recommendations
        });
    } catch (error) {
        console.error('Post Job Recommendations Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to compute job recommendations.'
        });
    }
});

// GET /api/jobs/:id - Single job details
router.get('/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).lean();
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job posting not found.'
            });
        }
        return res.status(200).json({
            success: true,
            job
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: 'Invalid job identifier.'
        });
    }
});

// POST /api/jobs - Create a job posting (authenticated)
router.post('/', protect, async (req, res) => {
    try {
        const {
            title,
            company,
            location,
            employmentType,
            jobRole,
            description,
            requiredSkills,
            experienceLevel,
            salaryRange
        } = req.body;

        if (!title || !company || !jobRole || !description) {
            return res.status(400).json({
                success: false,
                message: 'Title, company, job role, and description are required.'
            });
        }

        const job = await Job.create({
            title,
            company,
            location,
            employmentType,
            jobRole,
            description,
            requiredSkills: flattenSkills(requiredSkills),
            experienceLevel,
            salaryRange,
            createdBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: 'Job posting created successfully.',
            job
        });
    } catch (error) {
        console.error('Create Job Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to create job posting.'
        });
    }
});

// PUT /api/jobs/:id - Update job posting (authenticated)
router.put('/:id', protect, async (req, res) => {
    try {
        const updates = { ...req.body };
        if (updates.requiredSkills !== undefined) {
            updates.requiredSkills = flattenSkills(updates.requiredSkills);
        }

        const job = await Job.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job posting not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Job posting updated successfully.',
            job
        });
    } catch (error) {
        console.error('Update Job Error:', error.message);
        return res.status(400).json({
            success: false,
            message: 'Failed to update job posting.'
        });
    }
});

// DELETE /api/jobs/:id - Delete job posting (authenticated)
router.delete('/:id', protect, async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job posting not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Job posting deleted successfully.'
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: 'Failed to delete job posting.'
        });
    }
});

module.exports = router;
module.exports.ensureDefaultJobs = ensureDefaultJobs;
