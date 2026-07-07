import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';

export const SpinWheel: React.FC = () => {
  const { spins, addSpins, addPoints, addCredits } = useAuthStore();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [rewardMessage, setRewardMessage] = useState<string | null>(null);

  // Wheel Segments (Visual ONLY)
  // 1000 Credits, 10 Credits, 1 Credit, Points (10, 20, 30, 50, 60, 70, 100)
  const segments = [
    { label: '1000 CREDITS', color: '#ff0000', type: 'credits', value: 1000 },
    { label: '10 PTS', color: '#1a1a2e', type: 'points', value: 10 },
    { label: '10 CREDITS', color: '#ff8c00', type: 'credits', value: 10 },
    { label: '20 PTS', color: '#16213e', type: 'points', value: 20 },
    { label: '1 CREDIT', color: '#ffd700', type: 'credits', value: 1 },
    { label: '30 PTS', color: '#0f3460', type: 'points', value: 30 },
    { label: '50 PTS', color: '#1a1a2e', type: 'points', value: 50 },
    { label: '60 PTS', color: '#16213e', type: 'points', value: 60 },
    { label: '70 PTS', color: '#0f3460', type: 'points', value: 70 },
    { label: '100 PTS', color: '#4a00e0', type: 'points', value: 100 },
  ];

  const handleSpin = () => {
    if (spins <= 0 || spinning) return;
    setSpinning(true);
    setRewardMessage(null);
    useAuthStore.getState().addSpins(-1); // Deduct spin immediately

    // STRICT RIGGED PROBABILITY ENGINE (WEIGHTED LOGIC)
    // 1000 Credits & 10 Credits: Weight = 0
    // 1 Credit: Weight = 0.00001
    // Point Values: Evenly distributed
    const weights = [
      0, // 1000 CREDITS
      1, // 10 PTS
      0, // 10 CREDITS
      1, // 20 PTS
      0.00001, // 1 CREDIT
      1, // 30 PTS
      1, // 50 PTS
      1, // 60 PTS
      1, // 70 PTS
      1, // 100 PTS
    ];

    let totalWeight = weights.reduce((acc, val) => acc + val, 0);
    let random = Math.random() * totalWeight;
    let selectedIndex = 0;

    for (let i = 0; i < weights.length; i++) {
      if (random < weights[i]) {
        selectedIndex = i;
        break;
      }
      random -= weights[i];
    }

    const reward = segments[selectedIndex];

    // Calculate rotation to land on selected index
    const segmentAngle = 360 / segments.length;
    // We want the top (0 degrees) to be the selected segment.
    // SVG standard orientation puts 0 degrees at 3 o'clock or 12 depending on implementation.
    // Let's assume standard 12 o'clock pointer.
    const targetAngle = 360 - (selectedIndex * segmentAngle) - (segmentAngle / 2); 
    const spinsAmount = 5 * 360; // 5 full spins
    const finalRotation = rotation + spinsAmount + (targetAngle - (rotation % 360));

    setRotation(finalRotation);

    setTimeout(() => {
      setSpinning(false);
      setRewardMessage(`YOU WON ${reward.label}!`);
      if (reward.type === 'points') addPoints(reward.value);
      if (reward.type === 'credits') addCredits(reward.value);
    }, 5000); // 5s animation
  };

  return (
    <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-2xl p-8 shadow-sm my-8 flex flex-col items-center max-w-lg mx-auto">
      <h3 className="text-cyan-400 font-bold uppercase tracking-[0.2em] mb-2 text-center">DAILY SPIN REWARDS</h3>
      <div className="text-xs text-gray-400 mb-6 text-center">Spins Available: <span className="text-white font-bold">{spins}</span></div>
      
      <div className="relative w-64 h-64 mb-8">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-0 h-0 border-l-8 border-r-8 border-t-[16px] border-l-transparent border-r-transparent border-t-white z-10 filter drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]"></div>
        
        {/* Wheel */}
        <div 
          className="w-full h-full rounded-full border-4 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.3)] overflow-hidden relative"
          style={{ 
            transform: `rotate(${rotation}deg)`, 
            transition: 'transform 5s cubic-bezier(0.2, 0.8, 0.2, 1)' 
          }}
        >
          {segments.map((seg, i) => {
            const angle = (360 / segments.length) * i;
            return (
              <div 
                key={i}
                className="absolute top-0 left-1/2 origin-bottom flex items-start justify-center"
                style={{
                  width: '40px',
                  height: '50%',
                  marginLeft: '-20px',
                  transform: `rotate(${angle}deg)`,
                  backgroundColor: seg.color,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)' // Triangle slice
                }}
              >
                 <span className="text-[8px] font-bold text-white transform -rotate-90 mt-4 whitespace-nowrap">{seg.label}</span>
              </div>
            );
          })}
          {/* Wheel Center Cover */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-black border-2 border-cyan-500 rounded-full z-10 flex items-center justify-center">
            <div className="w-8 h-8 bg-cyan-900 rounded-full"></div>
          </div>
        </div>
      </div>

      <button 
        onClick={handleSpin} 
        disabled={spins <= 0 || spinning}
        className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold tracking-widest rounded-full uppercase shadow-[0_0_20px_rgba(6,182,212,0.4)] disabled:opacity-50 disabled:grayscale transition-all hover:scale-105"
      >
        {spinning ? 'SPINNING...' : 'SPIN WHEEL'}
      </button>

      {rewardMessage && (
        <div className="mt-6 text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 animate-in zoom-in">
          {rewardMessage}
        </div>
      )}
    </div>
  );
};
