import { Bot, User, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function ChatMessage({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`message-row ${isUser ? "message-user" : ""}`}>
      <div className={`avatar ${isUser ? "avatar-user" : "avatar-bot"}`}>
        {isUser ? <User size={17} /> : <Bot size={18} />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 text-xs font-semibold text-slate-500">{isUser ? "You" : "ChatNova"}</div>
        <div className="message-content">{message.content}</div>
        {!isUser && (
          <button onClick={copyMessage} className="copy-button" title="Copy response">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
    </div>
  );
}
