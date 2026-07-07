import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { GlitchTitle } from '../components/GlitchTitle';
import { useChatStore } from '../store/chatStore';
import { MessageSquare, ShieldAlert, User as UserIcon, AlertTriangle } from 'lucide-react';
import { ReportingModule } from '../components/ReportingModule';
import { useAuthStore } from '../store/authStore';

export const PublicProfile: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const [loading, setLoading] = useState(true);
  const { openChat } = useChatStore();
  const { user } = useAuthStore();

  useEffect(() => {
    // Mock loading
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, [userId]);


  const [showReport, setShowReport] = useState(false);


  if (loading) {
  
  const getBadge = (role: string) => {
    if (role === 'King') return <span title="Sovereign" className="ml-2 inline-flex items-center justify-center bg-yellow-500/20 text-yellow-400 border border-cyan-500/40 dark:border-purple-500/40 interactive-box rounded-full px-2 py-0.5 text-[10px] shadow-[0_0_15px_rgba(0,0,0,0.1)]">👑 KING</span>;
    if (role === 'Operator') return <span title="Operator" className="ml-2 inline-flex items-center justify-center bg-cyan-900/20 dark:bg-purple-900/20 text-cyan-500 dark:text-purple-500 border border-cyan-500/40 dark:border-purple-500/40 rounded-full px-2 py-0.5 text-[10px] shadow-[0_0_15px_rgba(0,0,0,0.1)]">⚙️ OPERATOR</span>;
    if (role === 'Seller' || role === 'Seller / Operator') return <span title="Seller" className="ml-2 inline-flex items-center justify-center bg-green-500/20 text-green-400 border border-green-500/50 rounded-full px-2 py-0.5 text-[10px] shadow-[0_0_15px_rgba(0,0,0,0.1)]">💰 SELLER</span>;
    return <span title="User" className="ml-2 inline-flex items-center justify-center bg-gray-500/20 text-gray-400 border border-gray-500/50 rounded-full px-2 py-0.5 text-[10px]">👤 USER</span>;
  };

  return (
      <div className="flex items-center justify-center min-h-[50vh] text-cyan-500 dark:text-purple-500 font-mono text-xs tracking-widest ">
        FETCHING ALIAS RECORD...
      </div>
    );
  }

  const isKing = userId?.toLowerCase() === 'admin' || userId?.toLowerCase() === 'king';
  
  // If it's the current user searching their own ID
  const isMe = user?.ashId === userId || user?.username === userId;
  
  const displayRole = isKing ? 'King' : (isMe ? user?.role || 'User' : 'Seller / Operator');
  const alias = isMe ? (user?.username || 'GUEST_USER') : (userId || 'Unknown_Entity');
  const avatar = isMe ? user?.avatar : null;
  const bio = isMe ? user?.bio : `Standard operator context data not available for ${alias}{getBadge(displayRole)}. Access restrictions apply.`;
  const ashId = isMe ? user?.ashId : userId;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex justify-between items-start pt-10">
        <div>
          <GlitchTitle text="PUBLIC PROFILE" className="text-3xl md:text-5xl" />
          <div className="text-gray-500 text-xs font-mono">GLOBAL DIRECTORY RECORD.</div>
        </div>
        
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowReport(true)}
            className="flex items-center gap-2 border border-red-500/60 shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-red-950/20 text-red-400 px-4 py-2 hover:bg-red-900/50 transition-colors rounded-xl font-mono"
          >
            <AlertTriangle size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest hidden md:inline">Report</span>
          </button>
          <button 
            onClick={() => openChat(alias)}
            className="flex items-center gap-6 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-cyan-950/20 text-cyan-500 dark:text-purple-500 px-4 py-2 hover:bg-cyan-900/50 transition-colors rounded-xl font-mono"
          >
            <MessageSquare size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Message</span>
          </button>
        </div>

      </header>

      <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 rounded-xl relative overflow-hidden font-mono">
        {isKing && (
           <div className="absolute top-6 right-0 p-6 bg-yellow-900/20 border-b border-l border-cyan-500/40 dark:border-purple-500/40 interactive-box text-yellow-500 flex items-center gap-6 text-[10px] uppercase font-bold tracking-widest rounded-bl-lg">
             <ShieldAlert size={12} /> SUPREME ADMIN
           </div>
        )}
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
           
           {/* Avatar */}
           <div className="w-24 h-24 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md overflow-hidden flex items-center justify-center shrink-0">
             <img src={avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${ashId || 'ASHBORN'}&baseColor=a855f7`} alt="Avatar" className="w-full h-full object-cover" />
           </div>
           
           <div className="flex-1 space-y-6 w-full">
             <div>
               <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">ALIAS</div>
               <div className={`text-2xl font-bold tracking-wider ${isKing ? 'text-yellow-400' : 'text-cyan-500 dark:text-purple-500'}`}>
                 {alias}
               </div>
               <div className="text-[10px] text-gray-600 mt-1 uppercase tracking-widest">
                 SYSTEM ID: {ashId}
               </div>
             </div>
             
             <div className="border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pt-4">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">BIO LOG</div>
                <div className="text-xs text-gray-300 min-h-[40px] whitespace-pre-wrap">
                  {bio}
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl p-6 bg-[#0a0a0e]/90 backdrop-blur-md">
                 <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">CLEARANCE LEVEL</div>
                 <div className="text-sm text-gray-300 uppercase">{displayRole}</div>
               </div>
               <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl p-6 bg-[#0a0a0e]/90 backdrop-blur-md">
                 <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">PLATFORM STATUS</div>
                 <div className="text-sm text-green-400 uppercase">ACTIVE / VERIFIED</div>
               </div>
             </div>
           </div>
        </div>
      </div>
      {/* Report Modal */}
      {showReport && (
        <ReportingModule targetUser={alias} onClose={() => setShowReport(false)} />
      )}
    </div>
  );
};

