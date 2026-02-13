import { GoogleGenerativeAI } from "@google/generative-ai";

// Ensure the API key exists to prevent cryptic errors later
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("⚠️ GEMINI_API_KEY is missing in your .env file.");
}

const genAI = new GoogleGenerativeAI(apiKey || "MISSING_KEY");

// specific configuration for the model
export const aiModel = genAI.getGenerativeModel({
  model: "gemini-1.5-flash", // Fast and efficient for workflows
});