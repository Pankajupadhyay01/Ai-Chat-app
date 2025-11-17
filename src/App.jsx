import { useState } from "react";
import Sidebar from "./component/Sidebar";
import ChatWindow from "./component/ChatWindow";
import { ChatProvider } from "./hooks/useChatStore.jsx";

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentSession, setCurrentSession] = useState("")

  return (
    <div className="h-screen flex overflow-hidden">
      <div className={`fixed inset-0 bg-black/50 z-40 md:hidden ${sidebarOpen ? "block" : "hidden"}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`fixed md:static z-50 bg-white w-64 h-full shadow-lg transform 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform md:translate-x-0`}>
        <Sidebar closeSidebar={() => setSidebarOpen(false)} setSession={setCurrentSession} />
      </aside>

      <main className="flex-1 flex flex-col h-full">
        <div className="md:hidden p-3 bg-white shadow flex items-center">
          <button onClick={() => setSidebarOpen(true)} className="text-2xl">☰</button>
          <h1 className="ml-4 font-semibold">AI Chat</h1>
        </div>

        {currentSession ? (
          <ChatWindow sessionId={currentSession} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Start a new chat
          </div>
        )}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <ChatProvider>
      <AppContent />
    </ChatProvider>
  );
};

export default App;