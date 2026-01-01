
import { GoogleGenAI } from "@google/genai";

// Fix: Initialize GoogleGenAI using process.env.API_KEY directly as per SDK requirements
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAISummary = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a professional, sophisticated 2-sentence insight about "${topic}" in the context of high-end architectural design and digital minimalism. Keep it abstract and philosophical.`,
    });
    // Fix: Access .text property directly (not a method) as per @google/genai documentation
    return response.text;
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "Intelligence unavailable at this moment. Proceeding with standard protocols.";
  }
};