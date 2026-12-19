"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useEffect, useRef } from "react";

export default function App() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status, error } = useChat();

  const bottomRef = useRef<HTMLDivElement>(null);

  const isLoading = status === "submitted" || status === "streaming";

  // Auto Scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Send Message
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    sendMessage({
      text: input.trim(),
    });

    setInput("");
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#1c1c1c] text-white flex flex-col"
    >
      <div className="w-full max-w-3xl mx-auto flex flex-col flex-1 px-4">
        {/* Empty State */}
        {messages.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            <h1 className="text-2xl md:text-3xl font-semibold">
              امروز چه چیزی می‌خوای بدونی؟
            </h1>

            <form onSubmit={handleSubmit} className="w-full">
              <div className="flex items-center gap-3 border border-[#444] rounded-full px-4 py-2 focus-within:border-[#777] transition">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="پیامت رو اینجا بنویس..."
                  disabled={isLoading}
                  className="flex-1 bg-transparent outline-none text-sm py-2 placeholder:text-gray-500"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-40 transition"
                >
                  ↑
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Chat Messages */}
        {messages.length > 0 && (
          <>
            <div dir="ltr" className="flex-1 overflow-y-auto py-8 space-y-8">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    dir="auto"
                    className={`max-w-[85%] text-sm leading-7 whitespace-pre-wrap ${
                      message.role === "user"
                        ? "bg-[#303030] px-5 py-3 rounded-2xl"
                        : "text-gray-200"
                    }`}
                  >
                    {message.parts.map((part, index) =>
                      part.type === "text" ? (
                        <span key={index}>{part.text}</span>
                      ) : null,
                    )}
                  </div>
                </div>
              ))}
              {error && (
                <div className="text-red-400 text-sm py-2">
                  خطا: {error.message}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="sticky bottom-0 bg-[#1c1c1c] pb-5 pt-3"
            >
              <div className="flex items-center gap-3 border border-[#444] rounded-full px-4 py-2 focus-within:border-[#777] transition">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="پیامت رو بنویس..."
                  disabled={isLoading}
                  className="flex-1 bg-transparent outline-none text-sm py-2 placeholder:text-gray-500"
                />
                  
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-40 transition"
                >
                  ↑
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
