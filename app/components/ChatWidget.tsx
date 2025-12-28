"use client";
import React, { useRef, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChatIcon, XIcon, SendIcon, RobotIcon } from "./Icons";
import { Message } from "../types";

// --- Chat Bubble Component ---
interface ChatBubbleProps {
  isOpen: boolean;
  onClick: () => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ isOpen, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className={`
        fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full shadow-lg transition-colors focus:outline-none focus:ring-4 focus:ring-primary/30 bg-indigo-400 cursor-pointer
        ${
          isOpen
            ? "bg-gray-800 text-white hover:bg-gray-900"
            : "bg-primary text-white hover:bg-indigo-700"
        }
      `}
      aria-label={isOpen ? "Close chat" : "Open chat"}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="close"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <XIcon className="h-8 w-8" />
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChatIcon className="h-8 w-8" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

// --- Message Item Component ---
const MessageItem: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mb-4 flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
          isUser
            ? "bg-primary text-indigo-600 rounded-br-none"
            : "bg-white text-gray-800 border border-gray-100 rounded-bl-none"
        } ${message.isError ? "bg-red-50 text-red-600 border-red-100" : ""}`}
      >
        {message.text}
      </div>
    </motion.div>
  );
};

// --- Chat Window Component ---
interface ChatWindowProps {
  isOpen: boolean;
  messages: Message[];
  onClose: () => void;
  onSend: (text: string) => void;
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  isOpen,
  messages,
  onClose,
  onSend,
  isLoading,
}) => {
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastMessage = messages[messages.length - 1];

  // Auto-scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300); // Wait for animation
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSend(inputValue);
      setInputValue("");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.95,
            transformOrigin: "bottom right",
          }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed bottom-24 right-5 z-40 flex h-125 max-h-[80vh] w-87.5 max-w-[calc(100vw-40px)] flex-col rounded-2xl bg-indigo-600 shadow-2xl ring-1 ring-black/5"
        >
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-primary px-4 py-3 text-white shadow-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <RobotIcon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Assistant</h3>
                <p className="text-xs text-indigo-200">Online</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-1 transition-colors hover:bg-white/20 focus:bg-white/20 focus:outline-none"
              aria-label="Close window"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="scrollbar-default flex-1 overflow-y-auto bg-gray-50 p-4">
            {messages.map((msg) => (
              <MessageItem key={msg.id} message={msg} />
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start mb-4"
              >
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none border border-gray-100 shadow-sm flex items-center space-x-1">
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
          {/* Suggestions */}
          <div>
            {lastMessage?.suggestions?.length ? (
              <div className="flex flex-wrap gap-2 p-3 bg-gray-100 rounded-b-xl">
                {lastMessage.suggestions.map((sug) => (
                  <button
                    key={sug}
                    onClick={() => onSend(sug)}
                    className="bg-indigo-500 text-white px-3 py-1 rounded-full hover:bg-indigo-600"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          {/* Input Area */}
          <div className="border-t border-gray-100 bg-white p-3 rounded-b-2xl">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary"
            >
              <input
                ref={inputRef}
                type="text"
                className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
                placeholder="Type a message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="text-primary transition-colors disabled:cursor-not-allowed disabled:text-gray-300 hover:text-indigo-700"
                aria-label="Send message"
              >
                <SendIcon className="h-5 w-5" />
              </button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main Container ---
const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: `model-${Date.now()}`,
          role: "model",
          text: "Hello! I'm Sadaf's assistant. How can I help you today?",
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = async (text: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }), // ✅ FIXED
      });

      const data = await response.json();

      const agentMessage: Message = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.answer,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "model",
          text: "Sorry, I encountered an error. Please try again.",
          timestamp: new Date(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ChatWindow
        isOpen={isOpen}
        messages={messages}
        onClose={toggleChat}
        onSend={sendMessage}
        isLoading={isLoading}
      />
      <ChatBubble isOpen={isOpen} onClick={toggleChat} />
    </>
  );
};

export default ChatWidget;
