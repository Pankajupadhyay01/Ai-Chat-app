import { useState } from "react";
import { Menu, MessageSquare, Sparkles } from "lucide-react";
import Sidebar from "./component/Sidebar";
import ChatWindow from "./component/ChatWindow";
import { ChatProvider } from "./hooks/useChatStore.jsx";

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentSession, setCurrentSession] = useState("")

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      <div className={`fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity duration-300 ${sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`fixed md:static z-50 w-80 h-full shadow-2xl transform transition-all duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0`}>
        <Sidebar closeSidebar={() => setSidebarOpen(false)} setSession={setCurrentSession} />
      </aside>

      <main className="flex-1 flex flex-col h-full">
        <header className="md:hidden px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg flex items-center">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            <Menu size={20} />
          </button>
          <div className="ml-3 flex items-center">
            <Sparkles className="text-yellow-300 mr-2" size={20} />
            <h1 className="text-white font-semibold text-lg">AI Assistant</h1>
          </div>
        </header>

        {currentSession ? (
          <ChatWindow sessionId={currentSession} />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to AI Assistant</h2>
              <p className="text-gray-600">Select a conversation or start a new chat to begin</p>
            </div>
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