
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
require('dotenv').config();
const logger = require('./logger');
// Import User Routes
const UserRoutes = require('./routes/UserRoutes');

// Create Express Application
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(logger);

// Connect User Routes
app.use('/api/users', UserRoutes);

// Home Route
app.get('/', (req, res) => {
    res.send('User Management Server is Running!');
});

// Connect MongoDB and Start Server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully');

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.log('MongoDB Connection Error:', error.message);
    });
app.use(express.json());
const middleware = (req, res, next) => {
    console.log("METHOD:", req.method);
    console.log("URL:", req.url);
    console.log("ORIGINAL URL:", req.originalUrl);
    next();
};

app.use(logger);