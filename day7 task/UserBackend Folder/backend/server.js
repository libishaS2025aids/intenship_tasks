
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import logger from "./middleware/logger.js";

dotenv.config();

const app = express();

// CORS
app.use(cors({
    origin: "http://localhost:5173"
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom middleware
const middleware = (req, res, next) => {
    console.log("URL METHOD:", req.method);
    console.log("URL:", req.originalUrl);
    next();
};

app.use(middleware);
app.use(logger);

// Home route
app.get("/", (req, res) => {
    res.send("PulseWorks API is running");
});

// User routes
app.use("/api/users", userRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error("Error:", err.message);

    res.status(400).json({
        message: err.message || "Something went wrong"
    });
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:");
        console.error(error);
        process.exit(1);
    }
};

startServer();
