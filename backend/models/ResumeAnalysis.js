const mongoose = require('mongoose');

const resumeAnalysisSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },
        filename: {
            type: String,
            required: true,
            trim: true
        },
        totalPages: {
            type: Number,
            default: 1
        },
        jobRole: {
            type: String,
            required: true,
            trim: true
        },
        totalSkills: {
            type: Number,
            default: 0
        },
        skills: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        },
        matchPercentage: {
            type: Number,
            default: 0
        },
        matchedSkills: {
            type: [String],
            default: []
        },
        missingSkills: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const ResumeAnalysis = mongoose.model('ResumeAnalysis', resumeAnalysisSchema);

module.exports = ResumeAnalysis;
