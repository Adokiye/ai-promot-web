import { useState, useRef, useEffect } from "react";
import type { KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  failedPrompt: string | null;
  onFailedPromptConsumed: () => void;
}

export function ChatInput({
  onSend,
  isLoading,
  failedPrompt,
  onFailedPromptConsumed,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Restore failed prompt back into the input field
  useEffect(() => {
    if (failedPrompt) {
      setInput(failedPrompt);
      onFailedPromptConsumed();
      textareaRef.current?.focus();
    }
  }, [failedPrompt, onFailedPromptConsumed]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
    }
  }, [input]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="sticky bottom-0 bg-cream border-t border-grey-border px-4 sm:px-6 lg:px-8 py-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-end gap-3 bg-white rounded-[30px] shadow-[0px_9px_33px_rgba(0,0,0,0.08)]
            p-2 pl-5 transition-all duration-150
            focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={isLoading}
            rows={1}
            className="flex-1 resize-none bg-transparent text-sm text-grey-dark
              placeholder:text-grey-text outline-none py-2 max-h-37.5
              leading-relaxed font-medium disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="shrink-0 h-11 w-11 rounded-full bg-primary text-white
              flex items-center justify-center
              hover:bg-primary-hover disabled:bg-primary-disabled disabled:cursor-not-allowed
              transition-all duration-700 cursor-pointer"
          >
            <FiSend className="w-4 h-4" />
          </button>
        </motion.div>
        <p className="text-[10px] text-grey-text text-center mt-2">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
