import { GoogleGenAI, Chat } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

// Initialize the API client
// NOTE: We assume process.env.API_KEY is available as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chatSession: Chat | null = null;

/**
 * Initializes or retrieves the existing chat session.
 * Uses gemini-2.5-flash for fast, responsive interactions suitable for a chat widget.
 */
const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: [
        {
          role: 'user',
          parts: [{ text: "Hello, who are you?" }],
        },
        {
          role: 'model',
          parts: [{ text: "Hello! I'm Alex's AI assistant. I can tell you all about his projects, skills, and experience. How can I help you today?" }],
        }
      ],
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const session = getChatSession();
    const result = await session.sendMessage({ message });
    return result.text ?? "";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    throw new Error("I'm having trouble connecting to my brain right now. Please try again later.");
  }
};