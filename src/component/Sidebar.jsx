import { useState } from "react";
import { Plus, Edit3, Download, Trash2, MessageSquare, Sparkles, Clock } from "lucide-react";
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
        <div className="h-full flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
            <div className="p-6 border-b border-slate-700/50">
                <div className="flex items-center mb-4">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl">
                        <Sparkles size={20} className="text-white" />
                    </div>
                    <h1 className="ml-3 text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        AI Assistant
                    </h1>
                </div>
                <button
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                    onClick={handleNewChat}
                >
                    <Plus size={18} className="mr-2" />
                    New Conversation
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-2">
                {sessions.length === 0 ? (
                    <div className="text-center py-8 text-slate-400">
                        <MessageSquare size={32} className="mx-auto mb-3 opacity-50" />
                        <p className="text-sm">No conversations yet</p>
                    </div>
                ) : (
                    sessions.map((session) => (
                        <div
                            key={session.id}
                            className={`mb-2 p-3 cursor-pointer rounded-xl transition-all duration-200 group hover:bg-slate-700/50 ${
                                session.id === activeSessionId 
                                    ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 shadow-lg" 
                                    : "hover:shadow-md"
                            }`}
                            onClick={() => handleSelectChat(session.id)}
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1 min-w-0">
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
                                            className="bg-slate-700 text-white px-3 py-2 rounded-lg text-sm w-full border border-slate-600 focus:border-blue-500 focus:outline-none"
                                            autoFocus
                                        />
                                    ) : (
                                        <>
                                            <div className="font-medium text-white truncate mb-1" onDoubleClick={(e) => handleRename(e, session)}>
                                                {session.title}
                                            </div>
                                            <div className="flex items-center text-xs text-slate-400">
                                                <Clock size={12} className="mr-1" />
                                                {session.qaPairs?.length || 0} messages
                                            </div>
                                        </>
                                    )}
                                </div>
                                <div className="flex ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <button
                                        className="text-slate-400 hover:text-blue-400 p-1.5 rounded-lg hover:bg-slate-600/50 transition-colors mr-1"
                                        onClick={(e) => handleRename(e, session)}
                                        title="Rename chat"
                                    >
                                        <Edit3 size={14} />
                                    </button>
                                    <button
                                        className="text-slate-400 hover:text-green-400 p-1.5 rounded-lg hover:bg-slate-600/50 transition-colors mr-1"
                                        onClick={(e) => handleExport(e, session.id)}
                                        title="Export chat"
                                    >
                                        <Download size={14} />
                                    </button>
                                    <button
                                        className="text-slate-400 hover:text-red-400 p-1.5 rounded-lg hover:bg-slate-600/50 transition-colors"
                                        onClick={(e) => handleDeleteChat(e, session.id)}
                                        title="Delete chat"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Sidebar;