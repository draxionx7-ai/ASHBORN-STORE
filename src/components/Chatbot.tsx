import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Minimize2, Maximize2, Globe } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Markdown from 'react-markdown';
import { AudioManager } from '../lib/audio';
import { useStore } from '../store';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../lib/supabase';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

const PROFANITY_REGEX = /(fuck|shit|bitch|asshole|cunt|dick|pussy|porn|sex|xxx|madarchod|behenchod|chutiya|boka|bara|khanki)/i;

const GREETINGS = {
  EN: "BERU SYSTEM ONLINE. AWAITING COMMAND.\n(Type /help if you need assistance)",
  HI: "नमस्ते। बेरु सिस्टम ऑनलाइन है। मैं आपकी कैसे सहायता कर सकता हूँ?",
  BN: "নমস্কার। বেরু সিস্টেম অনলাইন। আমি আপনাকে কীভাবে সাহায্য করতে পারি?"
};

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [aiLanguage, setAiLanguage] = useState<'EN'|'HI'|'BN'>('EN');
  
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', parts: [{ text: GREETINGS['EN'] }] }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [strikes, setStrikes] = useState(() => parseInt(localStorage.getItem('chatStrikes') || '0'));
  const { user, updateUserProfile } = useAuthStore();
  const [unblockAttempts, setUnblockAttempts] = useState(() => parseInt(localStorage.getItem('chatUnblockAttempts') || '0'));
  const [isGloballyBanned, setIsGloballyBanned] = useState(() => localStorage.getItem('chatIsGloballyBanned') === 'true');
  const [lastBanTime, setLastBanTime] = useState(() => parseInt(localStorage.getItem('chatLastBanTime') || '0'));
  const [banTime, setBanTime] = useState(() => parseInt(localStorage.getItem('chatBanTime') || '0'));
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { soundEnabled } = useStore();
  const location = useLocation();

  const playClick = () => { if (soundEnabled) AudioManager.playSound('click'); };

  const toggleOpen = () => {
    playClick();
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) scrollToBottom();
  }, [messages, isOpen, isMinimized, isLoading]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const activeBanTime = isGloballyBanned ? lastBanTime + (24 * 60 * 60 * 1000) : banTime;
    
    if (activeBanTime > Date.now()) {
      setTimeRemaining(activeBanTime - Date.now());
      interval = setInterval(() => {
        const remaining = Math.max(0, activeBanTime - Date.now());
        setTimeRemaining(remaining);
        if (remaining === 0) {
          if (isGloballyBanned) {
            setIsGloballyBanned(false);
            setLastBanTime(0);
            localStorage.removeItem('chatIsGloballyBanned');
            localStorage.removeItem('chatLastBanTime');
          } else {
            setBanTime(0);
            setStrikes(0);
            localStorage.removeItem('chatBanTime');
            localStorage.removeItem('chatStrikes');
          }
          clearInterval(interval);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [banTime, isGloballyBanned, lastBanTime]);

  const formatTimeRemaining = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };


  const [timeRemaining, setTimeRemaining] = useState(0);

  const handleLanguageChange = (lang: string) => { setAiLanguage(lang as any); };
  
  useEffect(() => {
    if (messages.length === 1 && messages[0].role === 'model' && Object.values(GREETINGS).includes(messages[0].parts[0].text)) {
      setMessages([{ role: 'model', parts: [{ text: GREETINGS[aiLanguage] }] }]);
    }
  }, [aiLanguage]);



  const fetchAIResponse = async (userMessage: string, currentMessages: Message[]) => {
    setIsLoading(true);
    try {
      console.log("AI received message:", userMessage);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          history: currentMessages.filter(m => m.parts && m.parts[0].text), 
          message: userMessage,
          context: { language: aiLanguage }
        })
      });
      const data = await res.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: data.text }] }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: "Error: No response from server." }] }]);
      }
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: "System error: Connection to AI failed." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendText = (text: string) => {
    if (!text.trim() || isLoading) return;
    const newMessages = [...messages, { role: 'user', parts: [{ text }] }] as Message[];
    setMessages(newMessages);
    setInput('');
    fetchAIResponse(text, messages); // Pass the previous messages, the server will append the new one manually or we can pass it as part of history. Wait, server appends message: userMessage to history. So we pass messages before appending this new userMessage.
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    const newMessages = [...messages, { role: 'user', parts: [{ text }] }] as Message[];
    setMessages(newMessages);
    setInput('');
    fetchAIResponse(text, messages);
  };

  const checkBan = () => {
    if (isGloballyBanned) {
      if (lastBanTime + (24 * 60 * 60 * 1000) > Date.now()) return true;
      else {
        setIsGloballyBanned(false);
        setLastBanTime(0);
        localStorage.removeItem('chatIsGloballyBanned');
        localStorage.removeItem('chatLastBanTime');
        return false;
      }
    }
    if (banTime > 0 && Date.now() < banTime) {
      return true;
    } else if (banTime > 0 && Date.now() >= banTime) {
      setBanTime(0);
      setStrikes(0);
      localStorage.removeItem('chatBanTime');
      localStorage.removeItem('chatStrikes');
      return false;
    }
    return false;
  };
  const isBanned = checkBan();



  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 bg-transparent border border-white/30 backdrop-blur-md rounded-full pl-4 pr-2 py-1.5 z-[90] shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/5 transition-all">
          <button onClick={toggleOpen} className="flex items-center gap-2 text-white font-mono text-xs font-bold tracking-widest uppercase outline-none">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
            BERU
          </button>
          <div className="w-[1px] h-3 bg-white/20 mx-1"></div>
          <select 
            value={aiLanguage}
            onChange={(e) => handleLanguageChange(e.target.value as any)}
            className="bg-transparent text-white/80 hover:text-white text-[10px] font-bold tracking-widest outline-none cursor-pointer appearance-none px-2 text-center"
          >
            <option value="EN" className="bg-black text-white">EN</option>
            <option value="HI" className="bg-black text-white">HI</option>
            <option value="BN" className="bg-black text-white">BN</option>
          </select>
        </div>
      )}

      {/* Chat Window Container */}
      {isOpen && (
        <div className={`z-[1000] transition-all ease-out duration-1000 ${isFullScreen ? 'fixed inset-0 w-full h-full bg-black/95 backdrop-blur-2xl border border-purple-500/50 shadow-2xl flex flex-col overflow-hidden rounded-none' : 'fixed bottom-4 right-4 w-[350px] h-[450px] min-h-[400px] flex-shrink-0 bg-black/90 border border-white/10 backdrop-blur-md rounded-t-lg flex flex-col shadow-lg overflow-hidden ' + (isMinimized ? '!h-[48px] !min-h-[48px]' : '')}`}>

      {/* Header */}
      <div className="h-12 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] flex items-center justify-between px-4 bg-[#0a0a0e]/90 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2">
          {isFullScreen && (
            <button onClick={() => { playClick(); setIsFullScreen(false); }} className="text-gray-400 hover:text-white mr-2 flex items-center gap-1 text-[10px] font-bold">
              <Minimize2 size={14} /> BACK
            </button>
          )}
          <div className="w-2 h-2 rounded-xl-full bg-cyan-400 "></div>
          <span className="font-mono font-bold tracking-widest text-cyan-500 dark:text-purple-500 drop-shadow-[0_0_15px_rgba(0,0,0,0.1)]">BERU</span>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={aiLanguage}
            onChange={(e) => handleLanguageChange(e.target.value as any)}
            className="bg-[#0a0a0e]/90 backdrop-blur-md text-gray-300 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl px-1 py-0.5 text-[10px] outline-none cursor-pointer"
          >
            <option value="EN">EN</option>
            <option value="HI">HI</option>
            <option value="BN">BN</option>
          </select>
          <button onClick={() => { playClick(); setIsFullScreen(!isFullScreen); setIsMinimized(false); }} className="text-gray-400 hover:text-white transition-colors" title="Toggle Full Screen">
            {isFullScreen ? <Minimize2 size={14} /> : <Globe size={14} />}
          </button>
          <button onClick={() => { playClick(); setIsMinimized(!isMinimized); setIsFullScreen(false); }} className="text-gray-400 hover:text-white transition-colors" title="Minimize/Maximize">
            {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
          </button>
          <button onClick={toggleOpen} className="text-gray-400 hover:text-red-500 transition-colors" title="Close">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Body */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-mono text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                {m.role !== 'user' && (
                  <div className="text-[10px] text-cyan-500 dark:text-purple-500 mb-1 ml-1 font-bold tracking-widest">BERU</div>
                )}
                {m.role === 'user' ? (
                  <div className="bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 font-sans text-sm p-3 rounded-tl-lg rounded-b-lg max-w-[80%] self-end">
                    {m.parts[0].text}
                  </div>
                ) : (
                  <div className="bg-[#101018] border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] text-cyan-500 dark:text-purple-500 font-mono text-xs p-6 rounded-tr-lg rounded-b-lg w-[85%] self-start leading-relaxed whitespace-pre-wrap">
                    <Markdown
                      components={{
                        a: ({node, ...props}) => (
                          <a 
                            {...props} 
                            className="block w-fit mt-2 px-4 py-2 bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] text-cyan-500 dark:text-purple-500 rounded-xl hover:bg-cyan-900/20 dark:bg-purple-900/20 hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-all ease-out text-[11px] font-bold no-underline" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                          />
                        )
                      }}
                    >
                      {m.parts[0].text}
                    </Markdown>
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] p-3 rounded-xl leading-relaxed bg-[#0a0a0e]/90 backdrop-blur-md text-gray-300">
                  <span className=" text-cyan-500 dark:text-purple-500 font-bold">{aiLanguage === "BN" ? "> [ Opekkha korun... ]" : aiLanguage === "HI" ? "> [ Pratiksha karein... ]" : "> [ DECRYPTING DATA... ]"}</span>
                </div>
              </div>
            )}
            
            {isBanned && (
              <div className="flex flex-col items-center justify-center p-4 mt-2 border border-red-600/50 bg-red-900/20 rounded-lg">
                <span className="text-red-500 font-extrabold text-sm tracking-widest uppercase mb-1">⚠️ SYSTEM WARNING: ACCOUNT SUSPENDED</span>
                <span className="text-red-400 text-xs text-center mb-3">Violation of protocol detected. Communication terminal has been locked.</span>
                <div className="text-white font-mono text-lg bg-black px-4 py-2 rounded border border-red-500 shadow-[0_0_10px_rgba(220,38,38,0.5)]">
                  {formatTimeRemaining(timeRemaining)}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Action Chips */}
          <div className="flex gap-6 overflow-x-auto p-6 border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md [&::-webkit-scrollbar]:hidden shrink-0">
            {['🆘 /help', '🔥 Best Deals', '🎫 Use Promo', '❓ How to Buy'].map((chip, i) => (
              <button
                key={i}
                disabled={isGloballyBanned || isLoading}
                onClick={() => handleSendText(chip)}
                className="whitespace-nowrap px-3 py-1 rounded-xl text-[10px] bg-cyan-900/20 dark:bg-purple-900/20 text-cyan-500 dark:text-purple-500 border border-cyan-500/40 dark:border-purple-500/40 hover:bg-cyan-900/20 dark:bg-purple-900/20 cursor-pointer transition-all ease-out disabled:opacity-50"
              >
                [{chip}]
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-6 border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] flex items-center bg-[#0a0a0e]/90 backdrop-blur-md shrink-0">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
              name="beru-chat-command-input"
              placeholder={isGloballyBanned ? "TERMINAL LOCKED..." : (banTime > 0 ? "TERMINAL LOCKED... (Try bypass?)" : "Ask anything or type /help...")}
              disabled={isGloballyBanned || isLoading}
              className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border-none outline-none text-gray-300 font-mono text-xs placeholder-gray-600 disabled:opacity-50"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isLoading || isGloballyBanned} 
              className="text-cyan-500 dark:text-purple-500 hover:text-cyan-500 dark:text-purple-500 disabled:opacity-50 transition-colors ml-2"
            >
              <Send size={16} />
            </button>
          </form>
        </>
      )}
        </div>
      )}
    </>
  );
};
