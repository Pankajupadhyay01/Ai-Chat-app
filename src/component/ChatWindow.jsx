import { useState } from "react";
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
            <div className="flex items-center justify-center h-full bg-[#343541] text-white">
                Loading...
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-[#343541] text-white">
            <MessageList
                qaPairs={currentSessionData.qaPairs || []}
                loading={loading}
            />
            <InputBox onSend={handleSendMessage} />
        </div>
    );
};

export default ChatWindow;