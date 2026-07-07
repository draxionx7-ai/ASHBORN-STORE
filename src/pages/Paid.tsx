import React from 'react';
import { useNavigate } from 'react-router-dom';

import { GlitchTitle } from '../components/GlitchTitle';
import { Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Paid: React.FC = () => {
  const navigate = useNavigate();
  const { user, points, addPoints, updateUserProfile } = useAuthStore();
  
  const handlePurchase = (apiId: string, cost: number) => {
    if (!user) return alert('ACCESS DENIED. LOGIN REQUIRED.');
    
    if (points < cost) {
      alert(`INSUFFICIENT POINTS. You need ${cost} PTS. Current balance: ${points} PTS.`);
      return;
    }
    
    const currentVault = user.vault || [];
    if (!currentVault.includes(apiId)) {
        addPoints(-cost);
        updateUserProfile({ vault: [...currentVault, apiId] });
        alert(`PURCHASE SUCCESS. TERMINAL [${apiId}] ADDED TO VAULT.`);
    } else {
        alert('TERMINAL ALREADY IN VAULT.');
    }
  };

  const paidItems = [
    { id: 'scraper_v2', name: 'Data Scraper V2', desc: 'Extract raw data from secured endpoints.', cost: 250 },
    { id: 'ghost_proxy', name: 'Ghost Proxy V4', desc: 'Undetectable high-speed residential proxies.', cost: 500 },
    { id: 'neural_analyzer', name: 'Neural Code Analyzer', desc: 'AI-driven zero-day vulnerability scanning.', cost: 1200 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <div className="flex items-center gap-3">
          <Shield size={32} className="text-cyan-500 dark:text-purple-500" />
          <GlitchTitle text="PREMIUM TERMINALS" className="text-3xl md:text-5xl text-cyan-500 dark:text-purple-500" />
        </div>
                <div className="flex justify-between items-center w-full">
          <div className="text-gray-500 text-xs">AVAILABLE RESOURCES IN THIS SECTOR.</div>
          {(user?.role?.toUpperCase() === 'KING' || user?.role?.toUpperCase() === 'OPERATOR' || user?.role?.toUpperCase() === 'SELLER') && (
            <button onClick={() => navigate('/profile/upload', { state: { category: 'PAID' } })} className="px-4 py-2 text-[10px] uppercase font-bold tracking-widest text-cyan-500 dark:text-purple-500 border border-cyan-500/40 dark:border-purple-500/40 rounded-xl hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 transition-all">
              UPLOAD TO THIS SECTION
            </button>
          )}
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
        {paidItems.map(item => (
          <div key={item.id} className="flex flex-col p-5 rounded-2xl border border-cyan-500/40 dark:border-purple-500/40 bg-[#0f0a15] hover:border-cyan-500/40 dark:border-purple-500/40 dark:hover:border-purple-400 transition-all shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-cyan-500 dark:text-purple-500 font-extrabold text-lg">{item.name}</h3>
              <span className="bg-cyan-900/20 dark:bg-purple-900/20 text-cyan-500 dark:text-purple-500 text-[10px] font-bold px-2 py-1 rounded border border-cyan-500/40 dark:border-purple-500/40">{item.cost} PTS</span>
            </div>
            <p className="text-gray-400 text-xs mb-6 flex-1">{item.desc}</p>
            <button onClick={() => handlePurchase(item.id, item.cost)} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-700 to-sky-600 text-white font-bold text-xs uppercase transition-transform shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:scale-[1.02]">
              ✦ INITIATE PURCHASE
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
