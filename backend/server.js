
const express = require('express');
const userRoutes = require('./routes/userRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const mcqRoutes = require('./routes/mcqRoutes');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.send('ResumeAI Backend Server is Running!');
});

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'ResumeAI API is healthy',
        status: 'Server Running'
    });
});

// Authentication routes
app.use('/api/auth', authRoutes);
// Protected user routes
app.use('/api/users', userRoutes);
// Resume analysis routes
app.use('/api/resume', resumeRoutes);
app.use('/api/mcq', mcqRoutes);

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
