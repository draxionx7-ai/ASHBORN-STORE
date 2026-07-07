import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export const PointGenerator: React.FC = () => {
  const { user, role } = useAuthStore();
  const navigate = useNavigate();
  
  const [targetUser, setTargetUser] = useState("");
  const [pointAmount, setPointAmount] = useState<number | "">("");
  const [reason, setReason] = useState("King's Reward");

  // Security check: Only King can access
  useEffect(() => {
    const isKing = user?.role?.toLowerCase() === 'king' || role?.toLowerCase() === 'king' || user?.role?.toLowerCase() === 'admin' || role?.toLowerCase() === 'admin';
    if (!isKing) {
      toast.error("ACCESS DENIED");
      navigate('/', { replace: true });
    }
  }, [user, role, navigate]);

  const handleInjectPoints = () => {
    if (!targetUser.trim()) return toast.error("❌ ERROR: Target User ID is required.");
    if (!pointAmount || pointAmount <= 0) return toast.error("❌ ERROR: Enter a valid custom point amount.");
    
    // Mock execution (Will be replaced with backend DB call)
    toast.success(`⚡ SUCCESS: Injected ${pointAmount} PTS directly to System ID: ${targetUser.toUpperCase()}`);
    
    // TODO: Update user's points in Firestore/Backend here
    setTargetUser("");
    setPointAmount("");
  };

  // If not king, render nothing while redirecting
  const isKing = user?.role?.toLowerCase() === 'king' || role?.toLowerCase() === 'king' || user?.role?.toLowerCase() === 'admin' || role?.toLowerCase() === 'admin';
  if (!isKing) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 px-4 md:px-8 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-[#0f0a15] border border-green-500/30 rounded-2xl p-6 md:p-10 shadow-[0_0_30px_rgba(74,222,128,0.1)]">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-3xl drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]">💰</span>
          <div>
            <h2 className="text-green-400 font-extrabold text-xl tracking-widest uppercase">Wealth Distribution Node</h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Inject premium credits directly into user vaults.</p>
          </div>
        </div>
        
        <div className="space-y-6">
          {/* Target User Input */}
          <div>
            <label className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-2 block">Target User ID / Alias</label>
            <input type="text" value={targetUser} onChange={(e) => setTargetUser(e.target.value)} placeholder="e.g., Ghost_Protocol" className="bg-[#f8f9fa] dark:bg-[#050508] border border-green-500/30 rounded-xl px-4 py-3 text-green-100 w-full focus:outline-none focus:border-green-400 focus:shadow-[0_0_15px_rgba(74,222,128,0.2)] text-sm font-mono transition-all" />
          </div>

          {/* Point Amount Input */}
          <div className="mt-4">
            <label className="text-[10px] text-yellow-400 font-bold tracking-widest uppercase mb-2 block">Custom Injection Amount (PTS)</label>
            <div className="flex items-center bg-[#f8f9fa] dark:bg-[#050508] border border-yellow-500/50 rounded-xl px-4 py-3 focus-within:border-yellow-400 focus-within:shadow-[0_0_15px_rgba(250,204,21,0.2)] transition-all">
              <span className="text-yellow-500 font-extrabold text-xl mr-3">✦</span>
              <input type="number" value={pointAmount} onChange={(e) => setPointAmount(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Enter unlimited amount..." className="bg-transparent text-yellow-100 w-full focus:outline-none text-xl font-mono" min="1" />
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleInjectPoints} 
            className="w-full py-3 rounded-xl bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-xs font-extrabold uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:bg-cyan-900/60 hover:scale-[1.02] mt-4 flex justify-center items-center gap-2"
          >
            ⚡ INJECT CREDITS
          </button>
        </div>
      </div>
    </div>
  );
};
