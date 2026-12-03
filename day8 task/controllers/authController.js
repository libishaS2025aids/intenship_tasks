
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Cookie settings
const getCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
    path: '/'
});

// POST /api/auth/register
export const registerUser = async (req, res) => {
    try {
        const { name, age, email, password } = req.body;

        // Check required fields
        if (!name || age === undefined || !email || !password) {
            return res.status(400).json({
                message: 'Name, age, email and password are required'
            });
        }

        // Validate age
        if (!Number.isFinite(Number(age)) || Number(age) < 1) {
            return res.status(400).json({
                message: 'Please enter a valid age'
            });
        }

        // Validate password
        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must contain at least 6 characters'
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Check whether email already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = await User.create({
            name,
            age: Number(age),
            email: normalizedEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser._id,
                name: newUser.name,
                age: newUser.age,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error('REGISTER ERROR:', error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        return res.status(500).json({
            message: 'Registration failed',
            error: error.message
        });
    }
};


// POST /api/auth/login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Find user by email
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing in .env file');
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Store JWT in HttpOnly cookie
        res.cookie('token', token, getCookieOptions());

        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('LOGIN ERROR:', error);

        return res.status(500).json({
            message: 'Login failed',
            error: error.message
        });
    }
};


// POST /api/auth/logout
export const logoutUser = (req, res) => {
    const options = getCookieOptions();

    delete options.maxAge;

    res.clearCookie('token', options);

    return res.status(200).json({
        message: 'Logout successful'
    });
};
