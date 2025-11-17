import { useState } from "react";
import useChatStore from "../hooks/useChatStore.jsx";

const Sidebar = ({ closeSidebar, setSession }) => {
    const { sessions, activeSessionId, setActiveSessionId, createNewSession, deleteSession, renameSession, exportSession } = useChatStore();
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    const handleNewChat = () => {
        createNewSession();
        closeSidebar();
    };

    const handleSelectChat = (sessionId) => {
        setActiveSessionId(sessionId);
        setSession(sessionId)
        closeSidebar();
    };

    const handleDeleteChat = (e, sessionId) => {
        e.stopPropagation();
        deleteSession(sessionId);
    };

    const handleRename = (e, session) => {
        e.stopPropagation();
        setEditingId(session.id);
        setEditTitle(session.title);
    };

    const handleSaveRename = (sessionId) => {
        if (editTitle.trim()) {
            renameSession(sessionId, editTitle.trim());
        }
        setEditingId(null);
    };

    const handleCancelRename = () => {
        setEditingId(null);
        setEditTitle("");
    };

    const handleExport = (e, sessionId) => {
        e.stopPropagation();
        exportSession(sessionId);
    };

    return (
        <div className="h-full flex flex-col bg-gray-900 text-white">
            <div className="p-4 border-b border-gray-700">
                <button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors"
                    onClick={handleNewChat}
                >
                    + New Chat
                </button>
            </div>

            <div className="flex-1 overflow-y-auto">
                {sessions.map((session) => (
                    <div
                        key={session.id}
                        className={`p-3 cursor-pointer border-b border-gray-700 hover:bg-gray-800 transition-colors group ${session.id === activeSessionId ? "bg-gray-700 border-l-4 border-blue-500" : ""
                            }`}
                        onClick={() => handleSelectChat(session.id)}
                    >
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                {editingId === session.id ? (
                                    <input
                                        type="text"
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                        onBlur={() => handleSaveRename(session.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleSaveRename(session.id);
                                            if (e.key === 'Escape') handleCancelRename();
                                        }}
                                        className="bg-gray-800 text-white px-2 py-1 rounded text-sm w-full"
                                        autoFocus
                                    />
                                ) : (
                                    <>
                                        <div className="font-medium" onDoubleClick={(e) => handleRename(e, session)}>{session.title}</div>
                                        <div className="text-xs text-gray-400">
                                            {session.qaPairs?.length || 0} messages
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    className="text-gray-400 hover:text-gray-300 p-1 mr-1"
                                    onClick={(e) => handleRename(e, session)}
                                    title="Rename chat"
                                >
                                    Edit
                                </button>
                                <button
                                    className="text-blue-400 hover:text-blue-300 p-1 mr-1"
                                    onClick={(e) => handleExport(e, session.id)}
                                    title="Export chat"
                                >
                                    Export
                                </button>
                                <button
                                    className="text-red-400 hover:text-red-300 p-1"
                                    onClick={(e) => handleDeleteChat(e, session.id)}
                                    title="Delete chat"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;