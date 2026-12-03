import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import checkRole from '../middleware/checkRole.js';

const router = express.Router();

// Any authenticated user can see their own profile.
router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({
        message: 'Welcome to your profile',
        user: req.user
    });
});

// Both user and admin roles can access this route.
router.get('/dashboard', authMiddleware, checkRole('user', 'admin'), (req, res) => {
    res.status(200).json({
        message: 'Welcome to the dashboard',
        user: req.user
    });
});

export default router;
