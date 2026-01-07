import { useState } from "react";
import api from "../services/api";
import Layout from "../components/layout";

export default function Chatbot() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);

  const sendQuery = async () => {
    if (!query.trim()) return;

    // Show user message
    setMessages((prev) => [
      ...prev,
      { type: "user", text: query }
    ]);

    try {
      const res = await api.post("/chatbot", { query });

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: JSON.stringify(res.data, null, 2)
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Error fetching response" }
      ]);
    }

    setQuery("");
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-xl font-bold mb-4">
          🤖 LabTrack Chatbot
        </h2>

        <div className="border rounded p-4 h-64 overflow-y-auto mb-4 bg-gray-50">
          {messages.length === 0 && (
            <p className="text-gray-400">
              Ask something like: show open tickets
            </p>
          )}

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`mb-2 ${
                m.type === "user"
                  ? "text-right"
                  : "text-left"
              }`}
            >
              <span
                className={`inline-block px-3 py-2 rounded ${
                  m.type === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-300 text-black"
                }`}
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="flex-1 border p-2 rounded"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask something like: show open tickets"
          />
          <button
            className="bg-blue-600 text-white px-4 rounded"
            onClick={sendQuery}
          >
            Send
          </button>
        </div>
      </div>
    </Layout>
  );
}
