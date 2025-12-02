import { useState, useEffect, createContext, useContext } from "react";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem("chatSessions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeSessionId, setActiveSessionId] = useState(() => {
    return localStorage.getItem("activeSessionId") || null;
  });

  useEffect(() => {
    localStorage.setItem("chatSessions", JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    if (activeSessionId) {
      localStorage.setItem("activeSessionId", activeSessionId);
    }
  }, [activeSessionId]);

  const createNewSession = () => {
    const id = `chat_${Date.now()}`;
    const newSession = {
      id,
      title: "New Chat",
      qaPairs: [],
      createdAt: new Date().toISOString(),
    };

    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(id);
  };

  const addQAPair = (sessionId, question, answer) => {
    setSessions(prev => prev.map(session => {
      if (session.id === sessionId) {
        const isFirstMessage = session.qaPairs.length === 0;
        const truncatedTitle = question.length > 30 ? question.substring(0, 30) + "..." : question;
        
        return {
          ...session,
          title: isFirstMessage ? truncatedTitle : session.title,
          qaPairs: [...session.qaPairs, {
            id: `qa_${Date.now()}`,
            question,
            answer,
            timestamp: Date.now()
          }]
        };
      }
      return session;
    }));
  };

  const getCurrentSessionData = (sessionId) => {
    return sessions.find(s => s.id === sessionId) || null;
  };

  const deleteSession = (sessionId) => {
    setSessions(prev => prev.filter(session => session.id !== sessionId));
    
    if (activeSessionId === sessionId) {
      const remainingSessions = sessions.filter(s => s.id !== sessionId);
      setActiveSessionId(remainingSessions.length > 0 ? remainingSessions[0].id : null);
    }
  };

  const renameSession = (sessionId, newTitle) => {
    setSessions(prev => prev.map(session => 
      session.id === sessionId ? { ...session, title: newTitle } : session
    ));
  };

  const exportSession = (sessionId) => {
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;
    
    const dataStr = JSON.stringify(session, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${session.title.replace(/[^a-z0-9]/gi, '_')}_chat_history.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ChatContext.Provider value={{
      sessions,
      activeSessionId,
      setActiveSessionId,
      createNewSession,
      addQAPair,
      getCurrentSessionData,
      deleteSession,
      renameSession,
      exportSession,
    }}>
      {children}
    </ChatContext.Provider>
  );
};

const useChatStore = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatStore must be used within ChatProvider');
  }
  return context;
};

export default useChatStore;