const express = require('express');
const axios = require('axios');

const QuizResult = require('../models/QuizResult');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

const NLP_SERVICE_URL = process.env.NLP_SERVICE_URL || 'http://127.0.0.1:8005';

// Generate MCQs
router.post('/generate', async (req, res) => {
    try {
        const { job_role, difficulty, count } = req.body;

        if (!job_role || !difficulty || !count) {
            return res.status(400).json({
                success: false,
                message: 'Job role, difficulty, and question count are required.'
            });
        }

        const response = await axios.post(
            `${NLP_SERVICE_URL}/generate-mcqs`,
            {
                job_role,
                difficulty,
                count: Number(count)
            }
        );

        res.status(200).json(response.data);

    } catch (error) {
        console.error(
            'MCQ Generation Error:',
            error.response?.data || error.message
        );

        res.status(error.response?.status || 500).json({
            success: false,
            message: error.response?.data?.detail || 'Failed to generate questions.'
        });
    }
});

// Save quiz result (login required)
router.post('/save-result', protect, async (req, res) => {
    try {
        const {
            jobRole,
            difficulty,
            totalQuestions,
            correctAnswers
        } = req.body;

        if (
            !jobRole ||
            !['Easy', 'Medium', 'Hard'].includes(difficulty) ||
            !Number.isInteger(totalQuestions) ||
            !Number.isInteger(correctAnswers) ||
            totalQuestions < 1 ||
            correctAnswers < 0 ||
            correctAnswers > totalQuestions
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid quiz result details.'
            });
        }

        const scorePercentage = Math.round(
            (correctAnswers / totalQuestions) * 100
        );

        const result = await QuizResult.create({
            user: req.user._id,
            jobRole,
            difficulty,
            totalQuestions,
            correctAnswers,
            scorePercentage
        });

        res.status(201).json({
            success: true,
            message: 'Quiz result saved successfully.',
            result
        });

    } catch (error) {
        console.error('Save Quiz Result Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Failed to save quiz result.'
        });
    }
});

// Get logged-in user's quiz history
router.get('/history', protect, async (req, res) => {
    try {
        const results = await QuizResult.find({
            user: req.user._id
        }).sort({ createdAt: -1 }).limit(50);

        res.status(200).json({
            success: true,
            total: results.length,
            results
        });

    } catch (error) {
        console.error('Fetch Quiz History Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch quiz history.'
        });
    }
});

// Get quiz performance analytics
router.get('/stats', protect, async (req, res) => {
    try {
        const userId = req.user._id;

        const [overallStats, roleStats] = await Promise.all([
            QuizResult.aggregate([
                { $match: { user: userId } },
                {
                    $group: {
                        _id: null,
                        totalQuizzes: { $sum: 1 },
                        averageScore: { $avg: '$scorePercentage' },
                        bestScore: { $max: '$scorePercentage' }
                    }
                }
            ]),

            QuizResult.aggregate([
                { $match: { user: userId } },
                {
                    $group: {
                        _id: '$jobRole',
                        attempts: { $sum: 1 },
                        averageScore: { $avg: '$scorePercentage' }
                    }
                },
                { $sort: { attempts: -1 } }
            ])
        ]);

        const stats = overallStats[0] || {
            totalQuizzes: 0,
            averageScore: 0,
            bestScore: 0
        };

        res.status(200).json({
            success: true,
            stats: {
                totalQuizzes: stats.totalQuizzes,
                averageScore: Math.round(stats.averageScore || 0),
                bestScore: stats.bestScore || 0,
                roleStats: roleStats.map(role => ({
                    jobRole: role._id,
                    attempts: role.attempts,
                    averageScore: Math.round(role.averageScore || 0)
                }))
            }
        });

    } catch (error) {
        console.error('Quiz Analytics Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch quiz analytics.'
        });
    }
});

// Get last 10 quiz attempts for performance trend
router.get('/trend', protect, async (req, res) => {
    try {
        const results = await QuizResult.find({
            user: req.user._id
        })
            .sort({ createdAt: -1 })
            .limit(10)
            .select('jobRole difficulty scorePercentage createdAt')
            .lean();

        // Display attempts from oldest to newest
        results.reverse();

        res.status(200).json({
            success: true,
            total: results.length,
            trend: results.map((result, index) => ({
                attempt: index + 1,
                jobRole: result.jobRole,
                difficulty: result.difficulty,
                score: result.scorePercentage,
                date: result.createdAt
            }))
        });

    } catch (error) {
        console.error('Quiz Trend Error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch quiz performance trend.'
        });
    }
});

module.exports = router;