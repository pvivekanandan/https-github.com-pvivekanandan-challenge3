import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
if (!process.env.API_KEY) {
    // This is a placeholder for environments where the key might not be set.
    // In a real deployed application, this check might be more robust or handled differently.
    console.warn("API_KEY environment variable not set. Using a placeholder.");
    process.env.API_KEY = "YOUR_API_KEY_HERE";
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateDailyBriefing(): Promise<string> {
  try {
    const prompt = `
      Generate a daily briefing for a user on a SaaS platform.
      The briefing should contain three distinct parts:
      1. A short, motivational quote.
      2. A summary of one major tech news headline from the last 24 hours.
      3. A single, interesting fun fact.

      Format the response exactly as follows, with each item on a new line:
      Quote: [The quote]
      News: [The news summary]
      Fact: [The fun fact]
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
}
