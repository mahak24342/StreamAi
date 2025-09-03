"use client";
import React, { useState } from "react";

const Page = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [streamResponse, setStreamResponse] = useState("");

  // Normal chat (non-streaming)
  const handleChat = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setResponse("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setResponse(data.response);
    } catch (err) {
      setResponse("Error fetching response");
    }
    setLoading(false);
  };

  // Streaming chat
  const handleStream = async () => {
    if (!message.trim()) return;

    setStreaming(true);
    setStreamResponse("");

    try {
      const res = await fetch("/api/chat-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setStreamResponse((prev) => prev + chunk);
      }
    } catch (err) {
      setStreamResponse("Error streaming response");
    }

    setStreaming(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-600 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-black text-center">AI Chat</h2>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          rows={4}
          className="w-full text-black p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
        />

        <div className="flex space-x-2">
          <button
            onClick={handleChat}
            disabled={loading || !message.trim()}
            className="flex-1 py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Loading..." : "Chat"}
          </button>

          <button
            onClick={handleStream}
            disabled={streaming || !message.trim()}
            className="flex-1 py-2 px-4 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {streaming ? "Streaming..." : "Stream"}
          </button>
        </div>

        {/* Display non-streaming response */}
        {response && (
          <div className="p-4 border rounded-lg bg-gray-50 text-gray-700 whitespace-pre-wrap">
            {response}
          </div>
        )}

        {/* Display streaming response */}
        {streamResponse && (
          <div className="p-4 border rounded-lg bg-gray-50 text-gray-700 whitespace-pre-wrap animate-pulse">
            {streamResponse}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
