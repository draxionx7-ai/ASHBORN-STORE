import React, { useState } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { Trophy } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  const [tab, setTab] = useState<'POINTS' | 'REFERRALS'>('POINTS');
  
  const topUsers = [
    { rank: 1, name: 'AurelioneX', isKing: true, score: '14,500 PTS' },
    { rank: 2, name: 'Shadow_Prime', isKing: false, score: '12,200 PTS' },
    { rank: 3, name: 'Nova_Flux', isKing: false, score: '10,100 PTS' },
    { rank: 4, name: 'Cyber_99', isKing: false, score: '8,450 PTS' },
    { rank: 5, name: 'Neon_Zero', isKing: false, score: '7,200 PTS' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <div className="flex items-center gap-3">
          <Trophy size={32} className="text-cyan-500 dark:text-purple-500" />
          <GlitchTitle text="LEADERBOARD" className="text-3xl md:text-5xl" />
        </div>
        <div className="text-gray-500 text-xs">GLOBAL RANKING SYSTEM.</div>
      </header>
      
      <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {['POINTS', 'REFERRALS'].map((t) => (
          <button 
            key={t}
            onClick={() => setTab(t as any)}
            className={`whitespace-nowrap px-6 py-2 rounded-xl border text-[10px] uppercase tracking-widest transition-colors ${
              tab === t 
                ? 'border-cyan-500/40 dark:border-purple-500/40 bg-cyan-900/20 dark:bg-purple-900/20 text-cyan-500 dark:text-purple-500 font-bold shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]' 
                : 'border-cyan-500/40 dark:border-purple-500/40 dark:border-gray-800 bg-[#0a0a0a] text-gray-500 hover:text-white'
            }`}
          >
            {t} RANKINGS
          </button>
        ))}
      </div>
      
      <div className="flex flex-col gap-2 mt-4 font-mono">
        {topUsers.map((user) => (
          <div key={user.rank} className="flex items-center justify-between p-4 mb-2 rounded border border-cyan-500/40 dark:border-purple-500/40 dark:border-gray-800 bg-[#0a0a0a] hover:border-cyan-500/40 dark:border-purple-500/40 dark:hover:border-purple-400 hover:bg-[#0f0a15] transition-all">
            <div className="flex items-center gap-4">
                <span className="text-cyan-500 dark:text-purple-500 font-bold text-lg w-6">#{user.rank}</span>
                <span className="text-white font-extrabold tracking-wider">{user.name} {user.isKing && '👑'}</span>
            </div>
            <span className="text-cyan-500 dark:text-purple-500 font-mono font-bold">{user.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
