
const express = require('express');
const router = express.Router();

// Import User Model
const User = require('../models/UserModel');

// Import checkRole Middleware
const checkRole = require('../checkRole');

// POST API - Add User
router.post('/add', async (req, res) => {
    try {
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age,
            role: req.body.role
        });

        const savedUser = await newUser.save();

        res.status(201).json({
            message: 'User added successfully',
            data: savedUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET API - Display All Users
router.get('/', async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            message: 'Users fetched successfully',
            data: users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// DELETE API - Only Admin Can Delete User
router.delete('/delete/:id', checkRole, async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully',
            data: deletedUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
