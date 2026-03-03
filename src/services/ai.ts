import type { AIProvider, ChatMessage } from '../types';
import { sendMessage as sendClaude } from './claude';
import { sendMessage as sendOpenAI } from './openai';

export async function sendMessage(
  provider: AIProvider,
  messages: ChatMessage[],
  signal?: AbortSignal
): Promise<string> {
  switch (provider) {
    case 'claude':
      return sendClaude(messages, signal);
    case 'openai':
      return sendOpenAI(messages, signal);
  }
}
