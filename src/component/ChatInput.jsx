import { useState } from "react";
import useChatStore from "../hooks/useChatStore";

export default function ChatInput() {
  const [text, setText] = useState("");

  const {
    activeSessionId,
    addMessage,
  } = useChatStore();

  const [loading, setLoading] = useState(false);

 async function handleSend() {
  if (!text.trim()) return;

  const userText = text;
  setText("");

  // 1️⃣ Add user message immediately
  addMessage(activeSessionId, {
    role: "user",
    content: userText,
    timestamp: Date.now(),
  });

  // 2️⃣ Show AI typing
  setLoading(true);

  try {
    // 3️⃣ Call your API
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userText }),
    });

    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg);
    }

    const data = await res.json();

    // 4️⃣ Push AI response
    addMessage(activeSessionId, {
      role: "assistant",
      content: data.reply,
      timestamp: Date.now(),
    });

  } catch (err) { 
    addMessage(activeSessionId, {
      role: "assistant",
      error: true,
      content: `⚠️ Error: ${err.message}`,
      timestamp: Date.now(),
    });

  } finally {
    setLoading(false);
  }
}


  return (
    <div className="p-4 border-t">
      <input
        className="w-full p-3 border rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
      />
      <button onClick={handleSend} className="mt-2 bg-blue-600 text-white px-4 py-2 rounded">
        Send
      </button>
    </div>
  );
}
