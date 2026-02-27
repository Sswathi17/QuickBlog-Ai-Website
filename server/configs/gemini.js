import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    // ✅ Correct way to extract text
    return response.candidates[0].content.parts[0].text;

  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

export default main;