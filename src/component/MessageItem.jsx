import ReactMarkdown from 'react-markdown';
import { User, Bot, Clock } from 'lucide-react';

const MessageItem = ({ pair }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-6 message-animation">
      <div className="flex flex-col space-y-4">
        <div className="flex justify-end">
          <div className="max-w-[80%] bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl rounded-tr-md px-4 py-3 shadow-lg">
            <div className="flex items-center mb-2">
              <User size={16} className="mr-2" />
              <span className="text-xs opacity-90">You</span>
              <div className="flex items-center ml-auto text-xs opacity-75">
                <Clock size={12} className="mr-1" />
                {formatTime(pair.timestamp)}
              </div>
            </div>
            <div className="text-white leading-relaxed">{pair.question}</div>
          </div>
        </div>
        
        <div className="flex justify-start">
          <div className="max-w-[85%] bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-lg border border-slate-200">
            <div className="flex items-center mb-2">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-1 rounded-full mr-2">
                <Bot size={14} className="text-white" />
              </div>
              <span className="text-xs text-slate-600 font-medium">AI Assistant</span>
            </div>
            <div className="text-slate-800 prose prose-slate max-w-none leading-relaxed">
              <ReactMarkdown 
                components={{
                  p: ({children}) => <p className="mb-2 last:mb-0">{children}</p>,
                  code: ({children}) => <code className="bg-slate-100 px-2 py-1 rounded text-sm font-mono">{children}</code>,
                  pre: ({children}) => <pre className="bg-slate-100 p-3 rounded-lg overflow-x-auto my-2">{children}</pre>
                }}
              >
                {pair.answer}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;