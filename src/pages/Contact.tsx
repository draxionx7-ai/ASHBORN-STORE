import React from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { Phone, Mail, Send, TerminalSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text="COMMUNICATIONS" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs">GLOBAL CONTACT PROTOCOLS.</div>
      </header>
      
      <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 max-w-3xl mx-auto mt-12 rounded-xl overflow-hidden">
        <div className="flex items-center gap-6 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pb-4 mb-6">
          <TerminalSquare size={20} className="text-cyan-500 dark:text-purple-500" />
          <h2 className="text-white text-sm tracking-widest uppercase font-bold">DIRECTORY .DAT</h2>
        </div>
        
        <div className="flex flex-col gap-4">
          <a 
            href="https://t.me/ASHBORNX7"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-6 w-full p-6 bg-[#151520]/80 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl text-gray-300 hover:text-cyan-500 dark:text-purple-500 hover:border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] hover:bg-cyan-900/20 dark:bg-purple-900/20 hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-all ease-out duration-1000 cursor-pointer text-sm tracking-widest font-mono uppercase no-underline"
          >
            <Send size={18} /> CONNECT VIA TELEGRAM
          </a>
          
          <a 
            href="mailto:draxionx7@gmail.com"
            className="flex items-center justify-center gap-6 w-full p-6 bg-[#151520]/80 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl text-gray-300 hover:text-cyan-500 dark:text-purple-500 hover:border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] hover:bg-cyan-900/20 dark:bg-purple-900/20 hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-all ease-out duration-1000 cursor-pointer text-sm tracking-widest font-mono uppercase no-underline"
          >
            <Mail size={18} /> SEND DIRECT EMAIL
          </a>
          
          <a 
            href="https://wa.me/79522385503"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-6 w-full p-6 bg-[#151520]/80 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl text-gray-300 hover:text-cyan-500 dark:text-purple-500 hover:border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] hover:bg-cyan-900/20 dark:bg-purple-900/20 hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-all ease-out duration-1000 cursor-pointer text-sm tracking-widest font-mono uppercase no-underline"
          >
            <Phone size={18} /> CHAT ON WHATSAPP
          </a>
        </div>
        
        <div className="mt-12 pt-6 border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)]">
          <div className="text-cyan-500 dark:text-purple-500 text-[10px] font-mono ">
            &gt; WAITING FOR SECURE CONNECTION...
          </div>
        </div>
      </div>
    </div>
  );
};
