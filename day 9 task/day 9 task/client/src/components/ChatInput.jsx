import { ArrowUp, Paperclip } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, loading }) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  }

  return (
    <div className="input-shell">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message ChatNova..."
        rows={1}
        maxLength={2000}
        aria-label="Enter your message"
      />
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs text-slate-500">
          <Paperclip size={15} /> <span>Shift + Enter for a new line</span>
        </span>
        <button className="send-button" onClick={onSend} disabled={loading || !value.trim()} aria-label="Send message">
          <ArrowUp size={19} />
        </button>
      </div>
    </div>
  );
}
