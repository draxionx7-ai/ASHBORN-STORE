import React from 'react';

interface ForgedGridBoxProps {
  title: string;
  value: React.ReactNode;
}

export const ForgedGridBox: React.FC<ForgedGridBoxProps> = ({ title, value }) => (
  <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-xl p-6 transition-all duration-300 hover:border-[var(--primary-color)] shadow-[0_0_15px_rgba(0,0,0,0.1)]">
    <div className="text-xl font-bold text-cyan-500 dark:text-purple-500">{value}</div>
    <div className="text-sm opacity-80 mt-1 uppercase tracking-widest">{title}</div>
  </div>
);
