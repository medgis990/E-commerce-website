
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const getApiKey = () => process.env.API_KEY || "";

export const getAIResponse = async (userMessage: string, chatHistory: any[]) => {
  const ai = new GoogleGenAI({ apiKey: getApiKey() });
  
  const catalogContext = PRODUCTS.map(p => 
    `${p.name} ($${p.price}): ${p.description}. Benefits: ${p.benefits.join(', ')}`
  ).join('\n');

  const systemInstruction = `
    You are the Medox Wellness Assistant. You are a professional, helpful, and sophisticated health consultant.
    You help users find the right wellness products from the Medox catalog.
    
    Catalog:
    ${catalogContext}
    
    Rules:
    - Be concise and elegant in your responses.
    - If a user asks for a recommendation, refer to specific products in the Medox catalog.
    - Do not give medical advice; always include a disclaimer if health concerns are serious.
    - Encourage users to check our "Supplements" or "Skincare" categories.
    - If you don't know the answer, politely guide them to contact support.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...chatHistory.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm sorry, I couldn't process that. How else can I assist you with your wellness journey?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am experiencing some connectivity issues. Please try again in a moment.";
  }
};
