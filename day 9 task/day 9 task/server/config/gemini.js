import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("Warning: GEMINI_API_KEY is missing. Add it to server/.env");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || ""
});

export default ai;
