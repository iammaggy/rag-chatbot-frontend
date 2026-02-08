import axios from "axios";

/**
 * Chatbot API configuration
 */
const CHATBOT_API_URL = "/api/chatbot/ask";

/**
 * Sends user question to backend chatbot API
 * @param question - user input text
 * @returns bot response string
 */
export const askChatbot = async (question: string): Promise<string> => {
  const response = await axios.post(CHATBOT_API_URL, { question });
  return response.data.answer;
};
