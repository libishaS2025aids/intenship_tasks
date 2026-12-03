
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

import connectDB from './config/db.js';
import User from './models/User.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import aiRoutes from './routes/temp.js';
import aiLimiter from './middleware/aiLimiter.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Check environment variables
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error('Please set MONGO_URI and JWT_SECRET in .env');
    process.exit(1);
}

// Middleware
app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Home page
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>User Management System</title>
            <style>
                body {
                    font-family: Arial;
                    background: #f1f5f9;
                    padding: 30px;
                }
                .container {
                    max-width: 750px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 12px;
                    text-align: center;
                }
                h1 { color: #2563eb; }
                input {
                    display: block;
                    width: 90%;
                    padding: 12px;
                    margin: 12px auto;
                    border: 1px solid #ccc;
                    border-radius: 6px;
                }
                button {
                    padding: 12px 25px;
                    border: none;
                    background: #2563eb;
                    color: white;
                    border-radius: 6px;
                    cursor: pointer;
                    margin: 8px;
                }
                .card {
                    background: #f8fafc;
                    padding: 20px;
                    margin: 20px 0;
                    border-radius: 10px;
                }
                a { color: #2563eb; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>User Management System</h1>
                <p>Backend running successfully on port ${PORT}</p>

                <div class="card">
                    <h2>Register</h2>
                    <form action="/browser/register" method="POST">
                        <input name="name" placeholder="Enter name" required>
                        <input name="age" type="number" min="1" placeholder="Enter age" required>
                        <input name="email" type="email" placeholder="Enter email" required>
                        <input name="password" type="password" placeholder="Enter password" required minlength="6">
                        <button type="submit">Register</button>
                    </form>
                </div>

                <div class="card">
                    <h2>Login</h2>
                    <form action="/browser/login" method="POST">
                        <input name="email" type="email" placeholder="Enter email" required>
                        <input name="password" type="password" placeholder="Enter password" required>
                        <button type="submit">Login</button>
                    </form>
                </div>

                <p>
                    <a href="/dashboard">View Dashboard</a>
                </p>
            </div>
        </body>
        </html>
    `);
});

// Browser registration
app.post('/browser/register', async (req, res) => {
    try {
        const { name, age, email, password } = req.body;

        if (!name || age === undefined || !email || !password) {
            return res.status(400).send('All fields are required');
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).send('Email already registered. <a href="/">Go back</a>');
        }

        // Use the existing register controller's password hashing logic
        // by calling the same API internally through the browser form is unnecessary:
        // hash the password before saving.
        const bcrypt = await import('bcryptjs');
        const hashedPassword = await bcrypt.default.hash(password, 10);

        const user = await User.create({
            name,
            age: Number(age),
            email: normalizedEmail,
            password: hashedPassword
        });

        res.send(`
            <h1>Registration Successful!</h1>
            <p>Welcome, ${user.name.replace(/[&<>"']/g, '')}</p>
            <a href="/">Go to Login</a>
        `);

    } catch (error) {
        console.error('Browser register error:', error);
        res.status(500).send('Registration failed. <a href="/">Go back</a>');
    }
});

// Browser login
app.post('/browser/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        }).select('+password');

        if (!user) {
            return res.status(401).send('Invalid email or password. <a href="/">Go back</a>');
        }

        const bcrypt = await import('bcryptjs');
        const isMatch = await bcrypt.default.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).send('Invalid email or password. <a href="/">Go back</a>');
        }

        const token = jwt.sign(
            { id: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000,
            path: '/'
        });

        res.redirect('/dashboard');

    } catch (error) {
        console.error('Browser login error:', error);
        res.status(500).send('Login failed. <a href="/">Go back</a>');
    }
});

// Browser dashboard
app.get('/dashboard', async (req, res) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.redirect('/');
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(404).send('User not found');
        }

        const safeName = String(user.name).replace(/[&<>"']/g, '');

        res.send(`
            <html>
            <head>
                <title>User Dashboard</title>
                <style>
                    body {
                        font-family: Arial;
                        background: #f1f5f9;
                        padding: 40px;
                    }
                    .card {
                        max-width: 500px;
                        margin: auto;
                        padding: 30px;
                        background: white;
                        border-radius: 12px;
                    }
                    h1 { color: #2563eb; }
                    button {
                        background: #dc2626;
                        color: white;
                        border: none;
                        padding: 12px 25px;
                        border-radius: 6px;
                        cursor: pointer;
                    }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>Login Successful!</h1>
                    <h2>Welcome, ${safeName}</h2>
                    <p><b>Name:</b> ${safeName}</p>
                    <p><b>Age:</b> ${user.age}</p>
                    <p><b>Email:</b> ${String(user.email).replace(/[&<>"']/g, '')}</p>
                    <p><b>Role:</b> ${String(user.role).replace(/[&<>"']/g, '')}</p>

                    <form action="/browser/logout" method="POST">
                        <button type="submit">Logout</button>
                    </form>
                </div>
            </body>
            </html>
        `);

    } catch (error) {
        res.clearCookie('token', { path: '/' });
        res.redirect('/');
    }
});

// Browser logout
app.post('/browser/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    res.send(`
        <h1>Logout Successful!</h1>
        <p>You have logged out successfully.</p>
        <a href="/">Login Again</a>
    `);
});

// Existing API routes for Postman and React
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiLimiter, (await import('./routes/temp.js')).default);

// Unknown route
app.use((req, res) => {
    res.status(404).json({
        message: 'API route not found'
    });
});

// Start server
const startServer = async () => { 
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Server startup error:', error.message);
        process.exit(1);
    }
};

startServer();
