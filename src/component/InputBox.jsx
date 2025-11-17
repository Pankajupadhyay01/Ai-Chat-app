import { useState } from "react";

const InputBox = ({ onSend }) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-[#40414f] border-t border-gray-700">
      <div className="max-w-3xl mx-auto flex items-end">
        <textarea
          className="w-full bg-[#40414f] text-white border border-gray-600 rounded-lg p-3 resize-none focus:outline-none"
          rows="2"
          placeholder="Send a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <button
          onClick={handleSend}
          className="ml-3 bg-[#0b93f6] hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default InputBox;