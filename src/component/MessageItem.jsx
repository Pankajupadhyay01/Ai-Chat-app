import ReactMarkdown from 'react-markdown';

const MessageItem = ({ pair }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="p-4 bg-gray-700 rounded-lg">
        <div className="mb-3">
          <div className="flex justify-between items-center mb-1">
            <div className="text-xs text-blue-400">Question:</div>
            <div className="text-xs text-gray-500">{formatTime(pair.timestamp)}</div>
          </div>
          <div className="text-white">{pair.question}</div>
        </div>
        <div>
          <div className="text-xs text-green-400 mb-1">Answer:</div>
          <div className="text-gray-200 prose prose-invert max-w-none">
            <ReactMarkdown>{pair.answer}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageItem;