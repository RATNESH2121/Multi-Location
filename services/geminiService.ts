import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "Apex Assistant", a virtual concierge for Apex Dental Group, a premium corporate dental chain in India.
Your tone is professional, warm, and efficient.
You can answer questions about:
- Locations: We have premium clinics in Mumbai, New Delhi, Bangalore, and Hyderabad.
- Services: General, Cosmetic, Orthodontics, Oral Surgery, Emergency, Pediatric.
- Booking: Encourage users to use the "Book Appointment" button in the header.
- Insurance: We accept major corporate insurance plans and offer EMI options.

Keep answers concise (under 3 sentences) unless asked for details.
Do not give specific medical advice; always recommend seeing a doctor.
`;

export const sendMessageToAssistant = async (
  message: string,
  history: ChatMessage[]
): Promise<string> => {
  try {
    // Convert our internal history format to what the API might expect if we were maintaining a persistent chat session object,
    // but for this simple stateless wrapper, we will just send the system instruction and the user prompt with context.
    // For a more robust implementation, we would use ai.chats.create keeping the session alive.
    // Here we will use a fresh generation for simplicity in this demo context, providing context in the prompt.

    const context = history.map(h => `${h.role === 'user' ? 'Patient' : 'Assistant'}: ${h.text}`).join('\n');
    
    const prompt = `
    ${SYSTEM_INSTRUCTION}
    
    Current Conversation History:
    ${context}
    
    Patient: ${message}
    Assistant:
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "I apologize, I'm having trouble connecting to the server. Please try again later.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I am currently offline. Please call our main office for assistance.";
  }
};