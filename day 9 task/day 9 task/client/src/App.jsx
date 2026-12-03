import { useState } from "react";
import { Menu, Moon, Sun, Sparkles } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import ChatMessage from "./components/ChatMessage.jsx";
import ChatInput from "./components/ChatInput.jsx";
import { useTheme } from "./context/ThemeContext.jsx";
import { sendChatMessage } from "./services/chatApi.js";

const welcomeMessage = {
  role: "assistant",
  content: "Hello! I'm ChatNova, your AI assistant. Ask me anything, and I'll do my best to help."
};

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  async function handleSend() {
    const message = input.trim();

    if (!message || loading) return;
    if (message.length > 2000) {
      setError("Please keep your message under 2000 characters.");
      return;
    }

    setError("");
    setInput("");
    setMessages((previous) => [...previous, { role: "user", content: message }]);
    setLoading(true);

    try {
      const reply = await sendChatMessage(message);
      setMessages((previous) => [...previous, { role: "assistant", content: reply }]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function startNewChat() {
    setMessages([]);
    setInput("");
    setError("");
  }

  const hasMessages = messages.length > 0;

  return (
    <div className="app-shell">
      <Sidebar
        onNewChat={startNewChat}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-panel">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <button className="icon-button" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
            <span className="font-semibold">ChatNova <span className="ml-1 text-xs font-normal text-slate-500">AI Assistant</span></span>
          </div>
          <button className="icon-button" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        <section className="chat-area">
          {!hasMessages ? (
            <div className="welcome-screen">
              <div className="welcome-logo"><Sparkles size={26} /></div>
              <h1>What can I help you with?</h1>
              <p>Ask a question, learn something new, or explore an idea.</p>
              <div className="suggestion-grid">
                {[
                  "Explain React useContext simply",
                  "Give me a beginner JavaScript project idea",
                  "How does an API work?"
                ].map((suggestion) => (
                  <button key={suggestion} className="suggestion-card" onClick={() => setInput(suggestion)}>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="conversation">
              {messages.map((message, index) => (
                <ChatMessage key={`${index}-${message.role}`} message={message} />
              ))}
              {loading && (
                <div className="message-row">
                  <div className="avatar avatar-bot"><Sparkles size={17} /></div>
                  <div className="flex items-center gap-2 pt-2 text-sm text-slate-500">
                    <span className="loading-dot" /> Gemini is thinking...
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="composer-area">
          {error && <div className="error-message" role="alert">{error}</div>}
          <ChatInput value={input} onChange={setInput} onSend={handleSend} loading={loading} />
          <p className="mt-3 text-center text-[11px] text-slate-500">
            ChatNova can make mistakes. Check important information.
          </p>
        </footer>
      </main>
    </div>
  );
}
