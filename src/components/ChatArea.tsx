import { useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMessageSquare } from 'react-icons/fi';
import type { ChatMessage as ChatMessageType } from '../types';
import { ChatMessage } from './ChatMessage';
import { Loader } from './Loader';

interface ChatAreaProps {
  messages: ChatMessageType[];
  isLoading: boolean;
}

export function ChatArea({ messages, isLoading }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
            <FiMessageSquare className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-grey-black mb-2">
            Welcome to AI Prompt
          </h2>
          <p className="text-grey-text text-sm max-w-md">
            Ask me anything. Type your question below and press Send or hit
            Enter.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto chat-scrollbar px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
        </AnimatePresence>
        <AnimatePresence>{isLoading && <Loader />}</AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
