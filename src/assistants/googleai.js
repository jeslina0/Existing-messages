// src/assistants/googleai.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GOOGLEAI_API_KEY;

if (!apiKey) {
  throw new Error("VITE_GOOGLEAI_API_KEY is missing in .env");
}

// Initialize the GoogleGenerativeAI client
const genAI = new GoogleGenerativeAI(apiKey);

export class Assistant {
  #chat;

  constructor(model = "gemini-pro") {
    const modelObj = genAI.getGenerativeModel({ model });
    this.#chat = modelObj.startChat();
  }

  async chat(content) {
    const result = await this.#chat.sendMessage(content);
    const response = await result.response;
    return response.text();
  }

  async *chatStream(content) {
    const modelObj = genAI.getGenerativeModel({ model: "gemini-pro" });
    const stream = await modelObj.generateContentStream(content);

    for await (const chunk of stream.stream) {
      yield chunk.text();
    }
  }
}
