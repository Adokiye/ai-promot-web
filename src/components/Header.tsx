import { useState, useEffect } from "react";
import { FiMessageSquare } from "react-icons/fi";
import type { AIProvider } from "../types";
import claudeIcon from "../assets/claude-icon.png";
import chatgptIcon from "../assets/chatgpt-icon.png";

interface HeaderProps {
  onClear: () => void;
  hasMessages: boolean;
  provider: AIProvider;
  onProviderChange: (provider: AIProvider) => void;
}

export function Header({
  onClear,
  hasMessages,
  provider,
  onProviderChange,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-cream transition-all duration-500 h-16
        ${scrolled ? "border-b border-grey-border shadow-sm" : "border-b border-transparent"}`}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <FiMessageSquare className="w-6 h-6 text-primary" />
          <h1 className="text-lg font-bold text-grey-black tracking-tight">
            AI Prompt
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Provider toggle */}
          <div className="flex items-center bg-white rounded-[50px] border border-grey-border p-0.5">
            <button
              onClick={() => onProviderChange("claude")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[50px] text-xs font-semibold transition-all duration-300 cursor-pointer
                ${
                  provider === "claude"
                    ? "bg-primary text-white"
                    : "text-grey-text hover:text-grey-dark"
                }`}
            >
              <img
                src={claudeIcon}
                alt="Claude"
                className={`w-4 h-4 rounded-full ${provider === "claude" ? "" : "opacity-70"}`}
              />
              Claude
            </button>
            <button
              onClick={() => onProviderChange("openai")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[50px] text-xs font-semibold transition-all duration-300 cursor-pointer
                ${
                  provider === "openai"
                    ? "bg-primary text-white"
                    : "text-grey-text hover:text-grey-dark"
                }`}
            >
              <img
                src={chatgptIcon}
                alt="ChatGPT"
                className={`w-4 h-4 rounded-full ${provider === "openai" ? "" : "opacity-70"}`}
              />
              ChatGPT
            </button>
          </div>

          {hasMessages && (
            <button
              onClick={onClear}
              className="h-10 px-6 sm:px-8 py-2 rounded-[50px] bg-white text-grey-dark text-sm font-semibold
                border border-grey-border hover:border-error hover:text-error
                transition-all duration-700 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
