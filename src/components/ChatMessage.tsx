import { motion } from "framer-motion";
import { FiUser } from "react-icons/fi";
import type { ChatMessage as ChatMessageType } from "../types";
import { MarkdownRenderer } from "./MarkdownRenderer";
import claudeIcon from "../assets/claude-icon.png";
import chatgptIcon from "../assets/chatgpt-icon.png";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const providerIcon = message.provider === "openai" ? chatgptIcon : claudeIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div
        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center overflow-hidden
          ${isUser ? "bg-primary text-white" : ""}`}
      >
        {isUser ? (
          <FiUser className="w-4 h-4" />
        ) : (
          <img
            src={providerIcon}
            alt={message.provider === "openai" ? "ChatGPT" : "Claude"}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Message bubble */}
      <div
        className={`rounded-[20px] px-5 py-3 text-sm leading-relaxed
          ${
            isUser
              ? "max-w-[75%] bg-primary text-white rounded-br-md"
              : "max-w-[85%] bg-white text-grey-dark shadow-[0px_9px_33px_rgba(0,0,0,0.08)] rounded-bl-md"
          }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap wrap-break-words m-0">
            {message.content}
          </p>
        ) : (
          <MarkdownRenderer content={message.content} />
        )}
        <span
          className={`block text-[10px] mt-1.5 ${
            isUser ? "text-white/60 text-right" : "text-grey-text"
          }`}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </motion.div>
  );
}
