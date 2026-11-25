
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

// Get logged-in user's profile
router.get('/me', protect, (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
});

module.exports = router;
