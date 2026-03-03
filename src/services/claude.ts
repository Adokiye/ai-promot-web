import type { ChatMessage, AnthropicRequestBody, AnthropicResponse, AnthropicErrorResponse } from '../types';

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY as string;

const SYSTEM_PROMPT = `You are a helpful, friendly AI assistant. Provide clear, concise answers. Use markdown formatting when helpful for code blocks, lists, or emphasis.`;

export async function sendMessage(
  messages: ChatMessage[],
  signal?: AbortSignal
): Promise<string> {
  if (!API_KEY || API_KEY === 'your-key-here') {
    throw new Error(
      'Anthropic API key is not configured. Add VITE_ANTHROPIC_API_KEY to your .env file.'
    );
  }

  const requestBody: AnthropicRequestBody = {
    model: 'claude-sonnet-4-20250514',
    system: SYSTEM_PROMPT,
    messages: messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
    max_tokens: 1024,
    temperature: 0.7,
  };

  const response = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify(requestBody),
    signal,
  });

  if (!response.ok) {
    let apiMessage: string | undefined;
    try {
      const errorData = (await response.json()) as AnthropicErrorResponse;
      apiMessage = errorData.error?.message;
    } catch {
      // Could not parse error body
    }
    throw new Error(
      apiMessage || `API error: ${response.status}`
    );
  }

  const data = (await response.json()) as AnthropicResponse;
  const textContent = data.content.find((block) => block.type === 'text');

  if (!textContent) {
    throw new Error('No response content received from Claude.');
  }

  return textContent.text.trim();
}
