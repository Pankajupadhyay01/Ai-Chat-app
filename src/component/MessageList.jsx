import MessageItem from "./MessageItem";

const MessageList = ({ qaPairs, loading }) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      {qaPairs.map((pair) => (
        <MessageItem 
          key={pair.id} 
          pair={pair}
        />
      ))}

      {loading && (
        <div className="text-gray-400 text-sm italic py-4 text-center">
          AI is typing...
        </div>
      )}
    </div>
  );
};

export default MessageList;