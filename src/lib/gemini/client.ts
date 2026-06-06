import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const geminiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function generateWithGemini(prompt: string): Promise<string> {
  try {
    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    return response.text();
  }catch (error: any) {
  console.error("FULL GEMINI ERROR:");
  console.error(error);

  if (error?.message) {
    console.error("MESSAGE:", error.message);
  }

  throw error;
}
}