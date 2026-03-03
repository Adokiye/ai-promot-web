import type { ChatMessage, OpenAIRequestBody, OpenAIResponse, OpenAIErrorResponse } from '../types';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY as string;

const SYSTEM_PROMPT = `You are a helpful, friendly AI assistant. Provide clear, concise answers. Use markdown formatting when helpful for code blocks, lists, or emphasis.`;

export async function sendMessage(
  messages: ChatMessage[],
  signal?: AbortSignal
): Promise<string> {
  if (!API_KEY || API_KEY === 'your-key-here') {
    throw new Error(
      'OpenAI API key is not configured. Add VITE_OPENAI_API_KEY to your .env file.'
    );
  }

  const requestBody: OpenAIRequestBody = {
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
    ],
    temperature: 0.7,
    max_tokens: 1024,
  };

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(requestBody),
    signal,
  });

  if (!response.ok) {
    let apiMessage: string | undefined;
    try {
      const errorData = (await response.json()) as OpenAIErrorResponse;
      apiMessage = errorData.error?.message;
    } catch {
      // Could not parse error body
    }
    throw new Error(
      apiMessage || `API error: ${response.status}`
    );
  }

  const data = (await response.json()) as OpenAIResponse;
  const content = data.choices[0]?.message?.content;

  if (!content) {
    throw new Error('No response content received from OpenAI.');
  }

  return content.trim();
}
