import { Router } from "express";
import ai from "../config/gemini.js";

const router = Router();

router.post("/chat", async (req, res, next) => {
  try {
    const message = req.body?.message;

    // Validate the user's message before calling Gemini.
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a message." });
    }

    if (message.length > 2000) {
      return res.status(400).json({ error: "Message must be 2000 characters or fewer." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message.trim()
    });

    const reply = result.text;

    if (!reply) {
      return res.status(502).json({ error: "Gemini returned an empty response. Please try again." });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Gemini chat error:", error.message);
    next(error);
  }
});

export default router;
