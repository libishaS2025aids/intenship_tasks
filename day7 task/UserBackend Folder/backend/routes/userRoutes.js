
import express from "express";
import User from "../models/userModel.js";
import upload from "../middleware/upload.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import checkRole from "../middleware/checkRole.js";

const router = express.Router();

// Upload image buffer to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "pulseworks",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        streamifier
            .createReadStream(fileBuffer)
            .pipe(stream);
    });
};

// CREATE USER
router.post("/", upload.single("image"), async (req, res) => {
    let uploadedPublicId = null;

    try {
        console.log("Received Body:", req.body);
        console.log("Received File:", req.file);

        const { name, email, age, role } = req.body;

        // Validate required fields
        if (!name || !email || !age || !role) {
            return res.status(400).json({
                message: "Name, email, age and role are required."
            });
        }

        const ageNumber = Number(age);

        if (!Number.isFinite(ageNumber) || ageNumber <= 0) {
            return res.status(400).json({
                message: "Please enter a valid age."
            });
        }

        let imageUrl = "";
        let imagePublicId = "";

        // Upload image if provided
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
            uploadedPublicId = result.public_id;
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim(),
            age: ageNumber,
            role,
            imageUrl,
            imagePublicId
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        // Delete uploaded image if database creation fails
        if (uploadedPublicId) {
            try {
                await cloudinary.uploader.destroy(uploadedPublicId);
            } catch (deleteError) {
                console.error("Cloudinary cleanup error:", deleteError);
            }
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// GET ALL USERS
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET SINGLE USER
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({
            message: "Invalid user ID"
        });
    }
});

// UPDATE USER
router.put("/:id", upload.single("image"), async (req, res) => {
    let newPublicId = null;

    try {
        const { name, email, age, role } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({
                    message: "Name cannot be empty."
                });
            }
            user.name = name.trim();
        }

        if (email !== undefined) {
            user.email = email.trim();
        }

        if (age !== undefined) {
            const ageNumber = Number(age);

            if (!Number.isFinite(ageNumber) || ageNumber <= 0) {
                return res.status(400).json({
                    message: "Please enter a valid age."
                });
            }

            user.age = ageNumber;
        }

        if (role !== undefined) {
            user.role = role;
        }

        const oldPublicId = user.imagePublicId;

        // Replace image if a new one is provided
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            newPublicId = result.public_id;

            user.imageUrl = result.secure_url;
            user.imagePublicId = result.public_id;
        }

        await user.save();

        // Delete previous image after successful update
        if (req.file && oldPublicId) {
            try {
                await cloudinary.uploader.destroy(oldPublicId);
            } catch (error) {
                console.error("Old image deletion failed:", error);
            }
        }

        res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        if (newPublicId) {
            try {
                await cloudinary.uploader.destroy(newPublicId);
            } catch (deleteError) {
                console.error(deleteError);
            }
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE USER
router.delete("/:id", checkRole, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Delete image from Cloudinary
        if (user.imagePublicId) {
            await cloudinary.uploader.destroy(user.imagePublicId);
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

export default router;
