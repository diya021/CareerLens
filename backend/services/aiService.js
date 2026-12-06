
import { GoogleGenAI } from "@google/genai";

export async function summarizeText(text) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `Summarize the following text in simple language:

    ${text}`
  });

  return response.text;
}
