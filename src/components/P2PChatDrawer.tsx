import React, { useState, useRef, useEffect } from 'react';
import { useChatStore } from '../store/chatStore';
import { useAuthStore } from '../store/authStore';
import { X, Send } from 'lucide-react';

export const P2PChatDrawer: React.FC = () => {
  const { isChatOpen, activeChatUser, closeChat, messages, sendMessage } = useChatStore();
  const { user, role } = useAuthStore();
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isChatOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatOpen]);

  if (!isChatOpen || !activeChatUser) return null;

  const myId = user?.email || role; // fallback ID if not logged in proper
  const targetId = activeChatUser;

  // Filter messages between me and target
  const chatHistory = messages.filter(
    (m) => (m.senderId === myId && m.receiverId === targetId) || (m.senderId === targetId && m.receiverId === myId)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !myId) return;
    sendMessage(myId, targetId, input.trim());
    setInput('');
  };

  return (
    <div className="fixed right-0 top-6 h-screen w-full md:w-96 bg-[#0a0a0e]/90 backdrop-blur-md border-l border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] z-[60] flex flex-col font-mono animate-in slide-in-from-right duration-1000 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
      {/* Header */}
      <div className="h-16 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex items-center justify-between px-4 shrink-0">
        <div className="flex flex-col">
          <span className="text-cyan-500 dark:text-purple-500 font-bold tracking-widest uppercase text-sm">ENCRYPTED P2P COMMS</span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Target: {targetId}</span>
        </div>
        <button onClick={closeChat} className="text-slate-500 hover:text-red-500 transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[#0a0a0e]/90 backdrop-blur-md/80">
        {chatHistory.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-xs text-gray-600 tracking-widest uppercase text-center">
            NO PRIOR TRANSMISSIONS.<br/>COMMUNICATION CHANNEL OPEN.
          </div>
        ) : (
          chatHistory.map((m) => {
            const isMe = m.senderId === myId;
            return (
              <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`text-[9px] mb-1 font-bold ${isMe ? 'text-cyan-500 dark:text-purple-500' : 'text-cyan-500 dark:text-purple-500'}`}>
                  {isMe ? 'YOU' : m.senderId}
                </div>
                <div className={`p-6 max-w-[85%] text-xs rounded-xl border ${isMe ? 'bg-cyan-950/20 border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500' : 'bg-cyan-950/20 border-cyan-500/40 dark:border-purple-500/40 interactive-box text-cyan-500 dark:text-purple-500'}`}>
                  {m.text}
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-6 bg-[#0a0a0e]/90 backdrop-blur-md border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] flex gap-6 shrink-0">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ENTER MESSAGE..." 
          className="flex-1 bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] px-3 py-2 text-white text-xs outline-none focus:border-cyan-500/40 dark:border-purple-500/40 transition-colors placeholder-slate-700"
        />
        <button 
          type="submit"
          className="bg-cyan-950/50 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] text-cyan-500 dark:text-purple-500 px-4 flex items-center justify-center hover:bg-cyan-900/50 transition-colors"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};
