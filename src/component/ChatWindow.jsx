import { useState } from "react";
import { Bot } from "lucide-react";
import MessageList from "./MessageList";
import InputBox from "./InputBox";
import useChatStore from "../hooks/useChatStore.jsx";
import { sendMessageToAI } from "../utils/api";

const ChatWindow = ({ sessionId }) => {
    const { activeSessionId, addQAPair, createNewSession, getCurrentSessionData } = useChatStore();
    const [loading, setLoading] = useState(false);

    const currentSessionData = getCurrentSessionData(sessionId);

    const handleSendMessage = async (text) => {
        if (!currentSessionData) return;

        setLoading(true);
        try {
            const aiResponse = await sendMessageToAI(text);
            addQAPair(currentSessionData.id, text, aiResponse);
        } catch (error) {
            addQAPair(currentSessionData.id, text, "Error getting response");
        } finally {
            setLoading(false);
        }
    };

    if (!activeSessionId) {
        createNewSession();
        return null;
    }

    if (!currentSessionData) {
        return (
            <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-50 to-slate-100">
                <div className="text-center">
                    <div className="animate-spin w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading conversation...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="hidden md:flex items-center px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-slate-200 shadow-sm">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                    <Bot className="text-white" size={20} />
                </div>
                <div className="ml-3">
                    <h2 className="font-semibold text-slate-800">{currentSessionData.title}</h2>
                    <p className="text-sm text-slate-500">{currentSessionData.qaPairs?.length || 0} messages</p>
                </div>
            </div>
            <MessageList
                qaPairs={currentSessionData.qaPairs || []}
                loading={loading}
            />
            <InputBox onSend={handleSendMessage} />
        </div>
    );
};

export default ChatWindow;