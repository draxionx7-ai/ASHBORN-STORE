import React, { useState } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { MessageSquare, Send } from 'lucide-react';

export const Messages: React.FC = () => {
    const [activeChat, setActiveChat] = useState(1);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([
    { text: 'Did you secure the latest dump?', sender: 'them', time: '12:41' },
    { text: 'Affirmative. Vault link generated.', sender: 'me', time: '12:42' }
  ]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    const now = new Date();
    const timeString = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
    setMessages(prev => [...prev, { text: newMessage, sender: 'me', time: timeString }]);
    setNewMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10 h-[85vh] flex flex-col">
      <header className="flex flex-col gap-4 pt-10 shrink-0">
        <GlitchTitle text="SECURE COMMS" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs">P2P ENCRYPTED MESSAGING.</div>
      </header>

      <div className="flex-1 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex overflow-hidden min-h-[400px] rounded-xl overflow-hidden">
        {/* Sidebar */}
        <div className="w-1/3 border-r border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex flex-col">
          <div className="p-6 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)]">
            <input type="text" placeholder="FILTER THREADS..." className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
          </div>
          <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {[1, 2, 3, 4, 5].map(i => (
              <div 
                key={i} 
                onClick={() => setActiveChat(i)}
                className={`p-6 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] cursor-pointer transition-all ease-out duration-1000 hover:border-cyan-500/40 dark:border-purple-500/40 active:border-cyan-500/40 dark:border-purple-500/40 active:shadow-[0_0_20px_rgba(168,85,247,0.5),inset_0_0_10px_rgba(168,85,247,0.2)] flex gap-6 ${activeChat === i ? 'bg-[#11111a] border-l-2 border-l-primary' : 'hover:bg-[#0a0a0e]/90 backdrop-blur-md'}`}
              >
                <div className="w-8 h-8 shrink-0 bg-[#1e1e2f] rounded-xl flex items-center justify-center text-xs text-gray-400">
                  <MessageSquare size={14} />
                </div>
                <div className="overflow-hidden">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`font-bold text-sm truncate ${activeChat === i ? 'text-cyan-500 dark:text-purple-500' : 'text-gray-300'}`}>@agent_{i}99</span>
                    <span className="text-[9px] text-gray-500">12:4{i}</span>
                  </div>
                  <div className="text-[10px] text-gray-500 truncate">
                    {i === 1 ? 'Are the files ready for drop?' : 'Connection verified.'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-[#0a0a0e]/90 backdrop-blur-md">
          {/* Chat Header */}
          <div className="p-6 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] flex justify-between items-center bg-[#11111a]">
            <div>
              <div className="font-bold text-sm text-cyan-500 dark:text-purple-500">@agent_{activeChat}99</div>
              <div className="text-[9px] text-green-500 flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-xl-full " /> CONNECTION SECURE
              </div>
            </div>
            <div className="text-[10px] text-gray-500 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] px-2 py-1 rounded-xl">RSA-4096</div>
          </div>

          {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="flex justify-center">
              <div className="bg-[#1e1e2f] px-3 py-1 rounded-xl text-[9px] text-gray-400">ENCRYPTION HANDSHAKE COMPLETE - 12:40</div>
            </div>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`text-xs p-3 max-w-[80%] font-mono ${msg.sender === 'me' ? 'bg-gradient-to-r from-[var(--primary-color)] to-blue-500 text-white rounded-xl-tl-lg rounded-xl-bl-lg rounded-xl-br-lg' : 'bg-[#1e1e2f] text-white rounded-xl-tr-lg rounded-xl-br-lg rounded-xl-bl-lg'}`}>
                  {msg.text}
                  <div className={`text-[9px] mt-1 text-right ${msg.sender === 'me' ? 'text-white/50' : 'text-gray-500'}`}>{msg.time}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Chat Input */}
                    <div className="p-6 border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="TRANSMIT MESSAGE..." 
                className="flex-1 bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 text-white text-xs outline-none focus:border-primary transition-colors font-mono rounded-xl"
              />
              <button 
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400 text-white p-3 hover:bg-gradient-to-r transition-colors rounded-xl"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
