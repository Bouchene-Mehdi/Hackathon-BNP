"use client";

import { useEffect, useRef } from "react";
import Message from "./Message";

interface ChatMessage {
  role: string;
  content: string;
}

export default function ChatWindow({ messages, loading }: { messages: ChatMessage[]; loading: boolean }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full text-gray-400">
          <p className="text-lg">Send a message to start chatting</p>
        </div>
      )}
      {messages.map((msg, i) => (
        <Message key={i} role={msg.role} content={msg.content} />
      ))}
      {loading && (
        <div className="flex justify-start mb-4">
          <div className="bg-gray-100 text-gray-500 px-4 py-3 rounded-2xl rounded-bl-sm text-sm">
            Thinking...
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
