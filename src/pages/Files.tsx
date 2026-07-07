import { UploadTerminal } from '../components/UploadTerminal';
import React, { useState, useEffect } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { supabase } from '../lib/supabase';
import { Download, Search } from 'lucide-react';
import { useNotificationStore } from '../store/notificationStore';
import { useAuthStore } from '../store/authStore';

export const Files: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const { addNotification } = useNotificationStore();
  const { user } = useAuthStore();
  const isSellerOrAbove = user?.role === 'Seller' || user?.role === 'Operator' || user?.role === 'King';

  useEffect(() => {
    const fetchFiles = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('files').select('*');
        if (error) throw error;
      } catch (e) {
        console.error(e);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    };
    fetchFiles();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text="VAULT" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs">SECURE DATA REPOSITORY. ALL TRANSFERS LOGGED.</div>
        {!isSellerOrAbove && (
          <div className="text-[10px] text-cyan-500 dark:text-purple-500 font-mono mt-2 uppercase tracking-widest border border-cyan-500/40 dark:border-purple-500/40 bg-cyan-950/20 p-2 rounded-xl">
            Status: View Only. To enable file transmission, you must attain 'Seller' clearance. Ask Beru Chat AI: 'How to become a seller?' for instructions.
          </div>
        )}
        
        <div className="relative border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex items-center p-6 mt-4 rounded-xl overflow-hidden">
          <Search size={16} className="text-gray-500 ml-2" />
          <input type="text" placeholder="SEARCH VAULT..." className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
        </div>
      </header>
      {isSellerOrAbove && <UploadTerminal />}

      {loading ? (
        <div className="text-cyan-500 dark:text-purple-500 text-xs tracking-widest ">
          FETCHING PROTOCOL ENVELOPE...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
             <div key={i} className="group border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 cursor-pointer transition-all ease-out duration-1000 hover:border-cyan-500/40 dark:border-purple-500/40 interactive-box flex flex-col justify-between h-[220px] rounded-xl overflow-hidden relative">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] text-cyan-500 dark:text-purple-500 dark:text-purple-400 dark:text-purple-400 px-2 py-0.5 border border-cyan-500/40 dark:border-purple-500/40 bg-[#0a0a0e]/90 backdrop-blur-md flex items-center gap-1 font-mono uppercase tracking-widest">
                      <Download size={10} /> PREMIUM
                    </span>
                    <span className="text-gray-500 text-[10px] font-mono">{(i * 1.5).toFixed(1)} GB</span>
                  </div>
                  <h3 className="text-sm font-bold mb-2 uppercase tracking-widest text-cyan-500 dark:text-purple-500 font-mono">ENCRYPTED DATA CACHE {i}</h3>
                  <p className="text-[10px] text-gray-500 line-clamp-2 uppercase tracking-widest font-mono">HIGH-VALUE INTEL & SOURCE ARCHIVE. RESTRICTED ACCESS.</p>
                </div>
                
                <div className="flex gap-2 mt-4 font-mono">
                  <button 
                    onClick={(e) => { e.stopPropagation(); addNotification(`[PURCHASE] Acquired ENCRYPTED DATA CACHE ${i} for 5 Premium Credits.`); alert('Purchased with 5 Credits!'); }}
                    className="flex-1 bg-cyan-950/50 text-cyan-500 dark:text-purple-500 border border-cyan-500/40 dark:border-purple-500/40 py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-cyan-900/20 dark:bg-purple-900/20 transition-colors"
                  >
                    5 CREDITS
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); addNotification(`[PURCHASE] Acquired ENCRYPTED DATA CACHE ${i} for 250 Points.`); alert('Purchased with 250 Points!'); }}
                    className="flex-1 bg-cyan-950/50 text-cyan-500 dark:text-purple-500 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-cyan-900/50 transition-colors"
                  >
                    250 POINTS
                  </button>
                </div>
             </div>
          ))}
        </div>
      )}
    </div>
  );
};
