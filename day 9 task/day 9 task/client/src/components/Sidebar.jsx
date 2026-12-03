import { MessageSquare, Plus, PanelLeftClose, Sparkles } from "lucide-react";

export default function Sidebar({ onNewChat, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-20 bg-black/50 md:hidden" onClick={onClose} aria-label="Close menu" />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="brand-icon"><Sparkles size={18} /></span>
            ChatNova
          </div>
          <button className="icon-button hidden md:inline-flex" onClick={onClose} title="Close sidebar"><PanelLeftClose size={18} /></button>
        </div>

        <button className="new-chat-button mt-8" onClick={() => { onNewChat(); onClose(); }}>
          <Plus size={17} /> New chat
        </button>

        <div className="mt-8 text-xs font-semibold uppercase tracking-wider text-slate-500">Workspace</div>
        <div className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500">
          <MessageSquare size={17} /> Current conversation
        </div>

        <div className="mt-auto rounded-xl border border-slate-700/30 p-3 text-xs leading-5 text-slate-500">
          <p className="font-semibold text-slate-400">ChatNova AI</p>
          <p>Powered by Google Gemini</p>
        </div>
      </aside>
    </>
  );
}
