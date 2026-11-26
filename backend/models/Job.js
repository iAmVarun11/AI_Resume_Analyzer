const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        company: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            default: 'Remote',
            trim: true
        },
        employmentType: {
            type: String,
            enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
            default: 'Full-time'
        },
        jobRole: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        requiredSkills: {
            type: [String],
            required: true,
            default: []
        },
        experienceLevel: {
            type: String,
            default: 'Entry to Mid-level',
            trim: true
        },
        salaryRange: {
            type: String,
            default: 'Competitive',
            trim: true
        },
        isActive: {
            type: Boolean,
            default: true
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Job = mongoose.model('Job', jobSchema);

module.exports = Job;
