import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export function getModel() {
  return new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  temperature: 0.5,
  maxOutputTokens: 1000,
  });
}
