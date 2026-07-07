import React, { useState, useEffect } from 'react';

import { GlitchTitle } from '../components/GlitchTitle';
import { useAuthStore } from '../store/authStore';
import { ArrowRight, Copy, Gift, BarChart, Settings, Upload as UploadIcon, ShieldAlert, Link as LinkIcon, Edit } from 'lucide-react';

export const NetworkCore: React.FC = () => {
  const { user, role, points, credits, loginStreak, lastClaimDate, claimDailyReward, referralCode } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [conversionPoints, setConversionPoints] = useState<number | ''>('');
  const [mode, setMode] = useState<'buyer'|'seller'|'operator'|'king'>('buyer');
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      setMode(role.toLowerCase() as any);
    }, 600);
  }, [role]);

  const today = new Date().toISOString().split('T')[0];
  const canClaim = lastClaimDate !== today;
  let nextReward = 20;
  let nextStreak = loginStreak + 1;
  if (nextStreak >= 16 && nextStreak <= 24) nextReward = 25;
  if (nextStreak >= 25 && nextStreak <= 30) nextReward = 30;

  const handleCopyReferral = () => {
    navigator.clipboard.writeText('https://ashborn.com/ref/' + referralCode);
    alert('Referral Link Copied! Send to earn 50 Pts per signup.');
  };

  const handleConvert = () => {
    const state = useAuthStore.getState();
    if (state.points >= Number(conversionPoints)) {
      state.addPoints(-Number(conversionPoints));
      state.addCredits(Number(conversionPoints) / 10);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 pb-10 pt-4 w-full max-w-full overflow-hidden px-4 lg:px-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start gap-4 pt-10">
        <div>
          <GlitchTitle text="NETWORK CORE" className="text-3xl md:text-5xl" />
          <div className="text-gray-500 text-xs font-mono">GLOBAL DATA VISUALIZATION.</div>
        </div>
        <div className="flex gap-4 md:gap-6 bg-[#0a0a0e]/90 backdrop-blur-md/60 border border-cyan-500/40 dark:border-purple-500/40 interactive-box p-4 md:p-6 rounded-xl overflow-x-auto no-scrollbar w-full md:w-auto font-mono">
          <button 
            onClick={() => setMode('buyer')}
            className={`px-4 py-1.5 text-[10px] uppercase tracking-widest transition-colors rounded-xl ${mode === 'buyer' ? 'bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400 text-white font-bold' : 'text-slate-500 hover:text-cyan-500 dark:text-purple-500'}`}
          >
            Buyer
          </button>
          {['Seller', 'Operator', 'King'].includes(role) && (
            <button 
              onClick={() => setMode('seller')}
              className={`px-4 py-1.5 text-[10px] uppercase tracking-widest transition-colors rounded-xl ${mode === 'seller' ? 'bg-cyan-500 text-black font-bold' : 'text-slate-500 hover:text-cyan-500 dark:text-purple-500'}`}
            >
              Seller
            </button>
          )}
          {['Operator', 'King'].includes(role) && (
            <button 
              onClick={() => setMode('operator')}
              className={`px-4 py-1.5 text-[10px] uppercase tracking-widest transition-colors rounded-xl ${mode === 'operator' ? 'bg-cyan-900/20 dark:bg-purple-900/20 text-white font-bold' : 'text-slate-500 hover:text-cyan-500 dark:text-purple-500'}`}
            >
              Operator
            </button>
          )}
        </div>
      </header>

      {loading ? (
        <div className="text-cyan-500 dark:text-purple-500 text-xs tracking-widest  font-mono">
          FETCHING PROTOCOL ENVELOPE...
        </div>
      ) : (
        <>
          {mode === 'buyer' && <BuyerDashboard />}
          {mode === 'seller' && <SellerDashboard />}
          {mode === 'operator' && <OperatorDashboard />}
        </>
      )}
    </div>
  );
};

const BuyerDashboard = () => {
  const { points, credits, loginStreak, lastClaimDate, claimDailyReward, referralCode, role } = useAuthStore();
  const [conversionPoints, setConversionPoints] = useState<number | ''>('');
  const today = new Date().toISOString().split('T')[0];
  const canClaim = lastClaimDate !== today;
  let nextReward = 20;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(120px,auto)]">
      <div className="md:col-span-2 md:row-span-2 bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-2xl p-6 shadow-sm flex flex-col justify-center">
          <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3 flex items-center gap-2">
            <Gift size={14} /> ECONOMY ENGINE
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-sm">
             
          </div>
      </div>
      <StatCard label="AVAILABLE POINTS" value={points.toString()} accent="cyan" />
      <StatCard label="PREMIUM CREDITS" value={credits.toString()} accent="purple" />
      <StatCard label="ACCOUNT ROLE" value={role} accent="white" />
    </div>
  );
};

const SellerDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(120px,auto)]">
        <StatCard label="TOTAL EARNINGS" value="$1,240.50" accent="green" />
        <StatCard label="SALES COUNT" value="142" accent="cyan" />
        <StatCard label="API REQUESTS" value="8,492" accent="purple" />
        <StatCard label="SELLER RATING" value="4.9/5" accent="gold" />
      </div>

      <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md rounded-xl p-6 font-mono">
        <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3 flex items-center gap-2 font-mono"><BarChart size={14} /> REVENUE GOAL TRACKER</h3>
        <div className="text-xs text-gray-400 mb-2 flex justify-between">
          <span>Target: $5,000.00</span>
          <span className="text-cyan-500 dark:text-purple-500">24.8% Complete</span>
        </div>
        <div className="w-full bg-[#1e1e2f] rounded-full h-3 mb-4 overflow-hidden shadow-inner">
          <div className="bg-gradient-to-r from-cyan-500 to-sky-600 h-3 rounded-full" style={{ width: '24.8%' }}></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md rounded-xl p-6">
          <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3 flex items-center gap-2 font-mono"><Settings size={14} /> UPI & WEBHOOK SETTINGS</h3>
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-gray-500 mb-1">UPI ID (RECEIVING)</label>
              <input type="text" defaultValue="sdaminun@fam" className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
            </div>
            <div>
              <label className="block text-gray-500 mb-1">WEBHOOK ENDPOINT</label>
              <input type="text" placeholder="https://your-api.com/webhook" className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
            </div>
            <button className="w-full py-3 rounded-xl bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-xs font-extrabold uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:bg-cyan-900/60 hover:scale-[1.02]">SAVE CONFIGURATION</button>
          </div>
        </div>
        <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md rounded-xl p-6">
          <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3 flex items-center gap-2 font-mono"><Edit size={14} /> COUPON CREATOR</h3>
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-gray-500 mb-1">CODE</label>
                <input type="text" placeholder="SUMMER50" className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
              </div>
              <div>
                <label className="block text-gray-500 mb-1">DISCOUNT %</label>
                <input type="number" placeholder="50" className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
              </div>
            </div>
            <button className="w-full py-3 rounded-xl bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-xs font-extrabold uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:bg-cyan-900/60 hover:scale-[1.02]">GENERATE COUPON</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const OperatorDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(120px,auto)]">
        <StatCard label="TOTAL SELLERS" value="48" accent="cyan" />
        <StatCard label="SYSTEM ALERTS" value="3" accent="red" />
        <StatCard label="SELLER CODES REMAINING" value="10" accent="purple" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md rounded-xl p-6">
          <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3 flex items-center gap-2 font-mono"><ShieldAlert size={14} /> SELLER MANAGEMENT</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between items-center bg-[#0a0a0e]/90 backdrop-blur-md p-6 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 interactive-box">
                <div>
                  <div className="text-xs text-white">Seller_Alpha_{i}</div>
                  <div className="text-[10px] text-gray-500">Expiry: 30 Days</div>
                </div>
                <button className="text-[9px] bg-red-950/50 text-red-400 px-3 py-1 border border-red-500/50 rounded-xl uppercase">Revoke</button>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md rounded-xl p-6">
          <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3 flex items-center gap-2 font-mono"><LinkIcon size={14} /> GENERATE CODES</h3>
          <div className="text-xs text-gray-400 mb-4">
            Generate SELLER or FREE codes to invite users. Operator restriction: Max 10 per week.
          </div>
          <div className="space-y-2 text-xs">
            <select className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box p-6 text-white rounded-xl outline-none focus:border-cyan-500/40 dark:border-purple-500/40 mb-2">
              <option value="seller">SELLER INVITE (30 DAYS)</option>
              <option value="free">FREE PROMO CODE</option>
            </select>
            <button className="w-full py-3 rounded-xl bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-xs font-extrabold uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:bg-cyan-900/60 hover:scale-[1.02]">GENERATE TOKEN</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, accent = "cyan" }: { label: string, value: string, accent?: string }) => {
  const accentColors: Record<string, string> = {
    cyan: "text-cyan-500 dark:text-purple-500",
    purple: "text-cyan-500 dark:text-purple-500",
    white: "text-white",
    green: "text-green-400",
    red: "text-red-400",
    gold: "text-yellow-400",
  };
  return (
    <div className="bg-[#0a0a0e]/90 backdrop-blur-md backdrop-blur-lg border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 flex flex-col justify-between rounded-xl h-full min-h-[120px]">
      <div className="text-slate-500 dark:text-gray-400 text-[10px] uppercase tracking-widest font-mono">{label}</div>
      <div className={`text-2xl md:text-3xl font-bold tracking-wider font-mono bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary-color)] to-blue-500`}>{value}</div>
    </div>
  );
};
