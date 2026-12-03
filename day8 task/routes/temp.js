
import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();

// GET test route
router.get("/test", (req, res) => {
    res.send("AI Routes Working Successfully");
});

// POST summarize route
router.post("/summarize", async (req, res) => {
    try {

        // 1. Get task from request body
        const { task } = req.body;

        // 2. Input validation
        if (
            !task ||
            typeof task !== "string" ||
            !task.trim()
        ) {
            return res.status(400).json({
                message: "Task field is required. Please enter a task."
            });
        }

        // 3. Gemini AI API call
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Summarize this task in 2 sentences: ${task.trim()}`
        });

        // 4. Restrict response length using slice
        const summary = response.text.slice(0, 200);

        // 5. Send summary response
        res.status(200).json({
            message: "Summary generated successfully",
            summary: summary
        });

    } catch (error) {

        // 6. Error handling
        console.error("GEMINI ERROR:", error);

        res.status(500).json({
            message: "AI summarization failed"
        });
    }
});

export default router;
