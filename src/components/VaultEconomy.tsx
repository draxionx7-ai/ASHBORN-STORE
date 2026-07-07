import React, { useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const VaultEconomy = () => {
  const { points, credits, claimDailyReward, lastClaimDate } = useAuthStore();
  const [conversionPoints, setConversionPoints] = useState<number | ''>('');
  
  const today = new Date().toISOString().split('T')[0];
  const canClaim = lastClaimDate !== today;
  const nextReward = 20;

  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 font-mono mt-8 px-4 md:px-8">
      
    </div>
  );
};
