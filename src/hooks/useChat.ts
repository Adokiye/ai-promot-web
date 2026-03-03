import { useState, useEffect, useRef, useCallback } from "react";
import type { AIProvider, ChatMessage } from "../types";
import { sendMessage } from "../services/ai";

const STORAGE_KEY = "ai-prompt-app-chat-history";
const PROVIDER_KEY = "ai-prompt-app-provider";

function loadMessages(): ChatMessage[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function loadProvider(): AIProvider {
  try {
    const stored = localStorage.getItem(PROVIDER_KEY);
    if (stored === "claude" || stored === "openai") return stored;
  } catch {
    // ignore
  }
  return "claude";
}

function saveMessages(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // localStorage full or unavailable
  }
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const [provider, setProviderState] = useState<AIProvider>(loadProvider);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  const setProvider = useCallback((p: AIProvider) => {
    setProviderState(p);
    try {
      localStorage.setItem(PROVIDER_KEY, p);
    } catch {
      // ignore
    }
  }, []);

  const send = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      setError(null);
      setFailedPrompt(null);

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      };

      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);

      abortControllerRef.current = new AbortController();

      try {
        const responseContent = await sendMessage(
          provider,
          updatedMessages,
          abortControllerRef.current.signal,
        );

        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: responseContent,
          timestamp: Date.now(),
          provider,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
        const errorMessage =
          err instanceof Error ? err.message : "An unexpected error occurred.";
        setError(errorMessage);
        // Revert: remove the user message from chat and restore it to the input
        setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
        setFailedPrompt(trimmed);
      } finally {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
    },
    [messages, isLoading, provider],
  );

  const clear = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setMessages([]);
    setIsLoading(false);
    setError(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const dismissError = useCallback(() => {
    setError(null);
  }, []);

  const consumeFailedPrompt = useCallback(() => {
    const prompt = failedPrompt;
    setFailedPrompt(null);
    return prompt;
  }, [failedPrompt]);

  return {
    messages,
    isLoading,
    error,
    failedPrompt,
    consumeFailedPrompt,
    provider,
    setProvider,
    send,
    clear,
    dismissError,
  };
}
