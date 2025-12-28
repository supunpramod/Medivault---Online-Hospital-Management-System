
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async summarizeReport(reportDetails: string) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Please provide a simple, patient-friendly summary of the following medical report details. Focus on key findings and what the patient should do next. Avoid heavy medical jargon where possible. 
        Report Details: ${reportDetails}`,
        config: {
          temperature: 0.7,
        }
      });
      return response.text || "Could not generate summary at this time.";
    } catch (error) {
      console.error("Gemini summarization error:", error);
      return "An error occurred while summarizing the report.";
    }
  },

  async getHealthAdvice(query: string) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a helpful and professional medical AI assistant. Answer the patient's query accurately but always include a disclaimer that you are an AI and they should consult a real doctor for serious concerns.
        Patient Query: ${query}`,
        config: {
          temperature: 0.8,
        }
      });
      return response.text || "I'm sorry, I couldn't process that health query.";
    } catch (error) {
      console.error("Gemini health advice error:", error);
      return "Health advice is currently unavailable.";
    }
  }
};
