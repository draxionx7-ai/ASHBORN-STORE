import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Link } from 'react-router-dom';
import { VaultEconomy } from '../components/VaultEconomy';
import { useAuthStore } from '../store/authStore';

export const Home: React.FC = () => {
  const [showBrowser, setShowBrowser] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuthStore();
  return (
    <div className="space-y-16 animate-fade-in pb-10">
      
      
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex flex-col justify-center items-center pt-32 pb-12 text-center animate-slide-in-top">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(var(--border-color) 1px, transparent 1px), linear-gradient(90deg, var(--border-color) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border bg-sky-100 text-sky-600 border-sky-200 dark:bg-purple-900/40 dark:bg-purple-900/40 dark:text-purple-400 dark:text-purple-400 dark:border-purple-500/40 dark:border-purple-500/40 text-[11px] font-semibold tracking-widest mb-6">
          ● V2.0 • NOW ONLINE
        </div>
        
        <h1 className="relative z-10 text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600 dark:from-purple-600 dark:to-sky-600 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)] dark:drop-shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]">Build. Scale.</span><br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600 dark:from-purple-600 dark:to-sky-600 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)] dark:drop-shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]">Dominate.</span>
        </h1>
        
        <p className="relative z-10 mt-6 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10 px-4">
          The underground marketplace for elite APIs. Ship faster, monetize harder, and plug into the world's most powerful endpoints — all from one console.
        </p>
        
        <div className="relative z-10 flex flex-row justify-center items-center w-full max-w-lg mx-auto gap-4 mt-10 px-4">
          <button onClick={() => setShowBrowser(true)} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-sky-400 dark:from-purple-600 dark:to-sky-600 text-white font-extrabold text-[12px] md:text-sm tracking-[0.1em] shadow-[0_0_20px_rgba(14,165,233,0.4)] dark:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] border border-cyan-500/40 dark:border-purple-500/40 dark:border-purple-500/40 hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] dark:hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all">
            <span className="text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,1)]">⚡</span> EXPLORE MARKETPLACE
          </button>
          <Link to="/profile" className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-[#0f0a15] border border-sky-200 dark:border-gray-600/70 text-sky-600 dark:text-gray-300 font-extrabold text-[12px] md:text-sm tracking-[0.1em] shadow-[0_0_15px_rgba(0,0,0,0.05)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:border-sky-500 dark:hover:border-cyan-500/40 dark:border-purple-500/40 dark:hover:border-purple-400 transition-all">
            <span className="text-sky-500 dark:text-gray-400">♦</span> BECOME A SELLER
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 w-full mt-4 mb-16">
        <div className="flex flex-row justify-center items-center w-full max-w-4xl mx-auto mt-12 px-4">
          <div className="flex flex-col items-center justify-center border-l border-cyan-500/30 dark:border-purple-500/30 px-6 py-2">
            <h3 className="text-xl font-black text-white">2,400+</h3>
            <p className="text-[8px] uppercase tracking-widest text-cyan-500 dark:text-purple-500 mt-1">APIS</p>
          </div>
          <div className="flex flex-col items-center justify-center border-l border-cyan-500/30 dark:border-purple-500/30 px-6 py-2">
            <h3 className="text-xl font-black text-white">100K+</h3>
            <p className="text-[8px] uppercase tracking-widest text-cyan-500 dark:text-purple-500 mt-1">REQUESTS</p>
          </div>
          <div className="flex flex-col items-center justify-center border-l border-r border-cyan-500/30 dark:border-purple-500/30 px-6 py-2">
            <h3 className="text-xl font-black text-white">99.9%</h3>
            <p className="text-[8px] uppercase tracking-widest text-cyan-500 dark:text-purple-500 mt-1">UPTIME</p>
          </div>
        </div>
      </section>
      <div className="border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] w-full" />

      {/* Trending Section */}
      <section className="mt-16 space-y-6 animate-slide-in-bottom" style={{ animationDelay: '400ms' }}>
        <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3">TRENDING.DAT</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[1, 2, 3].map(i => (
             <div key={i} className="group border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 cursor-pointer transition-all ease-out duration-1000 hover:border-cyan-500/40 dark:border-purple-500/40 active:border-cyan-500/40 dark:border-purple-500/40 active:shadow-[0_0_20px_rgba(168,85,247,0.5),inset_0_0_10px_rgba(168,85,247,0.2)] flex flex-col justify-between h-[200px] rounded-xl overflow-hidden">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] text-cyan-500 dark:text-purple-500 px-2 py-0.5 border border-cyan/30 bg-cyan-900/20 dark:bg-purple-900/20">PREMIUM</span>
                    <span className="text-gold text-xs">★ 4.9</span>
                  </div>
                  <h3 className="font-bold mb-1 text-sm group-hover:text-cyan-500 dark:text-purple-500 transition-colors">Core Dump Proxy v{i}.0</h3>
                  <p className="text-gray-500 text-[10px]">@zero_day_seller</p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                  <span className="font-bold text-sm">$49.99</span>
                  <button onClick={() => navigate('/paid')} className="text-[9px] uppercase tracking-widest border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 px-3 py-1.5 hover:bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400 hover:text-white transition-colors">
                    Acquire
                  </button>
                </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};
