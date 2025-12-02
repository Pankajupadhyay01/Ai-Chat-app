import { Bot } from 'lucide-react';
import MessageItem from "./MessageItem";

const MessageList = ({ qaPairs, loading }) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      {qaPairs.length === 0 && !loading ? (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-slate-700 mb-2">Start a conversation</h3>
            <p className="text-slate-500">Ask me anything and I'll help you out!</p>
          </div>
        </div>
      ) : (
        qaPairs.map((pair) => (
          <MessageItem 
            key={pair.id} 
            pair={pair}
          />
        ))
      )}

      {loading && (
        <div className="flex justify-start mb-6">
          <div className="max-w-[85%] bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-lg border border-slate-200">
            <div className="flex items-center mb-2">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-1 rounded-full mr-2">
                <Bot size={14} className="text-white" />
              </div>
              <span className="text-xs text-slate-600 font-medium">AI Assistant</span>
            </div>
            <div className="flex items-center space-x-1 typing-indicator">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              <span className="ml-2 text-sm text-slate-500">Thinking...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageList;