import { useState, useRef, useEffect } from "react";
import { Send, Smile, Mic, MicOff } from "lucide-react";

const InputBox = ({ onSend }) => {
  const [text, setText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        setText(prev => {
          const baseText = prev.replace(/\s*\[Listening...\]$/, '');
          return baseText + finalTranscript + (interimTranscript ? ` [Listening...]` : '');
        });
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
        setText(prev => prev.replace(/\s*\[Listening...\]$/, ''));
      };
      
      recognitionRef.current.onerror = () => {
        setIsListening(false);
        setText(prev => prev.replace(/\s*\[Listening...\]$/, ''));
      };
    }
  }, []);

  const toggleListening = () => {
    if (!isSupported) {
      alert('Speech recognition is not supported in your browser');
      return;
    }
    
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-slate-200">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end space-x-3 bg-white rounded-2xl shadow-lg border border-slate-200 p-2">
          <button 
            onClick={() => setText(prev => prev + '😊')}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-100 transition-colors"
            title="Add emoji"
          >
            <Smile size={20} />
          </button>
          
          <textarea
            className="flex-1 bg-transparent text-slate-800 placeholder-slate-400 resize-none focus:outline-none py-2 px-2 max-h-32"
            rows="1"
            placeholder="Type your message here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyPress}
            style={{
              minHeight: '24px',
              height: 'auto'
            }}
            onInput={(e) => {
              e.target.style.height = 'auto';
              e.target.style.height = e.target.scrollHeight + 'px';
            }}
          />
          
          <button 
            onClick={toggleListening}
            className={`p-2 rounded-lg transition-all duration-200 ${
              isListening 
                ? "bg-red-100 text-red-600 hover:bg-red-200" 
                : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            } ${!isSupported ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={!isSupported}
            title={isListening ? "Stop listening" : "Start voice input"}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          
          <button
            onClick={handleSend}
            disabled={!text.trim()}
            className={`p-2 rounded-lg transition-all duration-200 ${
              text.trim() 
                ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105" 
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            <Send size={20} />
          </button>
        </div>
        
        <div className="flex items-center justify-center mt-2 text-xs text-slate-400">
          <span>Press Enter to send, Shift + Enter for new line</span>
        </div>
      </div>
    </div>
  );
};

export default InputBox;