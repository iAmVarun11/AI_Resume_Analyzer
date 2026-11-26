const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const mcqRoutes = require('./routes/mcqRoutes');
const jobRoutes = require('./routes/jobRoutes');
const roadmapRoutes = require('./routes/roadmapRoutes');
const platformRoutes = require('./routes/platformRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.send('CareerLens (ResumeAI) Backend Server is Running!');
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'CareerLens API is healthy',
        status: 'Server Running'
    });
});

// Authentication routes
app.use('/api/auth', authRoutes);
// Protected user routes
app.use('/api/users', userRoutes);
// Resume analysis routes
app.use('/api/resume', resumeRoutes);
// MCQ preparation & quiz history routes
app.use('/api/mcq', mcqRoutes);
// Job postings & job recommendations routes
app.use('/api/jobs', jobRoutes);
// Personalized learning roadmap routes
app.use('/api/roadmap', roadmapRoutes);
// Landing overview & platform/admin statistics routes
app.use('/api/platform', platformRoutes);
app.use('/api/admin', platformRoutes);

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
    res.status(404).json({
        success: false,
        message: `API route not found: ${req.method} ${req.originalUrl}`
    });
});

// Start server after connecting to MongoDB
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`ResumeAI Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
