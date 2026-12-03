import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import aiRoutes from "./routes/aiRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
app.use(express.json({ limit: "10kb" }));

// Allow up to 20 chat requests from one IP in each 15-minute window.
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "You have sent too many messages. Please wait a few minutes and try again."
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "ChatNova backend is running." });
});

app.use("/api/ai", chatLimiter, aiRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`ChatNova backend running at http://localhost:${PORT}`);
});
