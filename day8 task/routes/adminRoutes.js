import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import checkRole from '../middleware/checkRole.js';

const router = express.Router();

// Only a logged-in admin can access this route.
router.get('/dashboard', authMiddleware, checkRole('admin'), (req, res) => {
    res.status(200).json({
        message: 'Welcome Admin!',
        user: req.user
    });
});

export default router;
