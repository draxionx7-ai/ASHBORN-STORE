import React from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { Radio } from 'lucide-react';

export const Broadcasts: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <div className="flex items-center gap-3">
          <Radio size={32} className="text-cyan-500 dark:text-purple-500 " />
          <GlitchTitle text="BROADCASTS" className="text-3xl md:text-5xl" />
        </div>
        <div className="text-gray-500 text-xs uppercase tracking-widest">GLOBAL SYSTEM ANNOUNCEMENTS.</div>
      </header>

      <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md max-w-4xl rounded-xl overflow-hidden">
        <div className="p-6 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#11111a] flex items-center gap-6">
          <div className="w-2 h-2 bg-green-500 rounded-xl-full " />
          <span className="text-[10px] text-green-500 uppercase tracking-widest font-mono">LIVE FEED ACTIVE</span>
        </div>
        
        <div className="divide-y divide-[#1e1e2f]">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-6 hover:bg-[#11111a] transition-colors group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400/10 text-cyan-500 dark:text-purple-500 border border-primary/30 rounded-xl px-2 py-1 uppercase tracking-widest">
                  {i === 1 ? 'URGENT' : 'UPDATE'}
                </span>
                <span className="text-[10px] text-gray-500 font-mono">2026.07.{10-i} 14:00</span>
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-cyan-500 dark:text-purple-500 transition-colors">
                {i === 1 ? 'MARKETPLACE FEE REVISION PROTOCOL' : `SYSTEM PATCH V2.${i} DEPLOYED`}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Notice to all active terminals: Operational fees for the marketplace have been adjusted due to increased quantum routing costs. Sellers will now experience a 1.2% base network fee on all transactions over $100.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                <span>AUTHOR: </span>
                <span className="text-gold font-bold">@SYSTEM_CORE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
