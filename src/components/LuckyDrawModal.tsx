import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { X, Sparkles, Loader2, Gift } from 'lucide-react';

export const LuckyDrawModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [spinning, setSpinning] = useState(false);
  const { addCredits, addPoints } = useAuthStore();
  const [result, setResult] = useState<string | null>(null);

  const handleSpin = () => {
    setSpinning(true);
    setTimeout(() => {
      const r = Math.random();
      let reward = '';
      if (r < 0.000001) {
        reward = '10 Credits';
        addCredits(10);
      } else if (r < 0.000011) {
        reward = '1 Credit';
        addCredits(1);
      } else {
        reward = '50 Points';
        addPoints(50);
      }
      
      setResult(reward);
      setSpinning(false);
      toast.success(`You won ${reward}!`);
      
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050508]/90 backdrop-blur-md p-4 animate-in fade-in duration-500 font-mono text-white">
      <div className="w-full max-w-md bg-[#0a0a0e] border border-purple-500/50 rounded-xl p-8 shadow-[0_0_30px_rgba(168,85,247,0.3)] flex flex-col relative overflow-hidden text-center items-center">
        {/* Glow Effects */}
        <div className="absolute top-[-50px] left-[-50px] w-32 h-32 bg-purple-600/20 blur-[50px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[-50px] right-[-50px] w-32 h-32 bg-pink-600/20 blur-[50px] rounded-full pointer-events-none"></div>

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10">
          <X size={24} />
        </button>

        
        {/* Wheel Container */}
        <div className="relative mb-6 flex items-center justify-center w-32 h-32">
          {/* Inner static icon */}
          <div className="absolute z-10 flex items-center justify-center">
            {result ? <Gift size={40} className="text-purple-400" /> : <Sparkles size={40} className="text-purple-500" />}
          </div>
          
          {/* Spinning wheel rim */}
          <div 
            className={`w-full h-full rounded-full border-4 border-dashed border-purple-500/50 transition-all ${
              spinning ? 'animate-[spin_0.5s_linear_infinite]' : ''
            }`}
            style={{
              boxShadow: spinning ? '0 0 30px rgba(168,85,247,0.5)' : '0 0 15px rgba(168,85,247,0.2)'
            }}
          ></div>
        </div>
        
        <h2 className="text-2xl text-purple-400 font-black uppercase tracking-[0.2em] mb-2 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
          DAILY LUCKY DRAW
        </h2>
        
        <p className="text-gray-400 text-xs mb-8 tracking-widest uppercase">
          Test your luck today. Win Credits or Points!
        </p>

        {result ? (
          <div className="animate-in zoom-in duration-300">
            <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-widest">Congratulations!</h3>
            <div className="py-4 px-8 border border-purple-500/50 bg-purple-900/30 rounded-lg shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <span className="text-2xl font-black text-purple-300 tracking-[0.2em]">{result}</span>
            </div>
            <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">Balance Updated Successfully</p>
          </div>
        ) : (
          <button 
            onClick={handleSpin}
            disabled={spinning}
            className={`w-full py-4 rounded-xl font-bold text-lg uppercase tracking-[0.2em] transition-all relative overflow-hidden ${
              spinning 
                ? 'bg-purple-900/40 border-purple-500/30 text-purple-400 cursor-not-allowed' 
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] border border-purple-400'
            }`}
          >
            {spinning ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" size={20} /> SPINNING...
              </span>
            ) : (
              'SPIN NOW'
            )}
          </button>
        )}
      </div>
    </div>
  );
};
