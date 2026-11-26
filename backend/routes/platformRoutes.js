const express = require('express');

const User = require('../models/user');
const Job = require('../models/Job');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const QuizResult = require('../models/QuizResult');
const protect = require('../middleware/authMiddleware');
const { ensureDefaultJobs } = require('./jobRoutes');

const router = express.Router();

// GET /api/platform/overview - Public overview for Landingpage
router.get('/overview', async (req, res) => {
    try {
        await ensureDefaultJobs();

        const [totalJobs, activeJobs, totalAnalyses, totalUsers] =
            await Promise.all([
                Job.countDocuments(),
                Job.countDocuments({ isActive: true }),
                ResumeAnalysis.countDocuments(),
                User.countDocuments()
            ]);

        return res.status(200).json({
            success: true,
            platform: {
                name: 'CareerLens',
                tagline: 'AI-Powered Resume Analyzer and Job Recommendation Platform',
                supportedRolesCount: 8,
                activeJobs,
                totalJobs,
                totalAnalyses,
                totalUsers,
                routes: {
                    landing: '/',
                    login: '/login',
                    register: '/register',
                    dashboard: '/dashboard',
                    resumeAnalyzer: '/resume-analyzer',
                    jobRecommendations: '/job-recommendations',
                    learningRoadmap: '/learning-roadmap',
                    mcqPreparation: '/mcq-preparation',
                    quizHistory: '/quiz-history'
                }
            }
        });
    } catch (error) {
        console.error('Platform Overview Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to load platform overview.'
        });
    }
});

// GET /api/platform/stats - Protected platform & admin statistics
router.get('/stats', protect, async (req, res) => {
    try {
        await ensureDefaultJobs();

        const [totalUsers, totalJobs, activeJobs, totalAnalyses, totalQuizzes] =
            await Promise.all([
                User.countDocuments(),
                Job.countDocuments(),
                Job.countDocuments({ isActive: true }),
                ResumeAnalysis.countDocuments(),
                QuizResult.countDocuments()
            ]);

        return res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalJobs,
                activeJobs,
                totalAnalyses,
                totalQuizzes
            }
        });
    } catch (error) {
        console.error('Platform Stats Error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to load platform statistics.'
        });
    }
});

module.exports = router;
