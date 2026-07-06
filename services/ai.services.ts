import * as SecureStore from "expo-secure-store";
import OpenAI from "openai";

export type AIExplanation = {
  explanation: string;
  summary: string;
  suggestions: string[];
};

export const explainSnippet = async (
  code: string,
  language: string,
): Promise<AIExplanation> => {
  const apiKey = await SecureStore.getItemAsync("gemini_api_key");

  if (!apiKey) {
    throw new Error("Gemini API key not found. Please add it in Settings.");
  }

  const client = new OpenAI({
    apiKey,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    dangerouslyAllowBrowser: true,
  });

  const response = await client.chat.completions.create({
    model: "gemini-2.5-flash",
    messages: [
      {
        role: "system",
        content:
          "You are an expert programming tutor. Always respond with valid JSON only.",
      },
      {
        role: "user",
        content: `
Analyze the following ${language} code.

Return ONLY valid JSON.

{
  "explanation": "Explain what the code does.",
  "summary": "Provide a short summary.",
  "suggestions": [
    "Suggestion 1",
    "Suggestion 2",
    "Suggestion 3"
  ]
}

Code:

${code}
`,
      },
    ],
    response_format: {
      type: "json_object",
    },
  });

  const content = response.choices[0].message.content;

  if (!content) {
    throw new Error("No response received from AI.");
  }

  return JSON.parse(content) as AIExplanation;
};
