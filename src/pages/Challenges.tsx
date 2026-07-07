import React, { useState, useEffect } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { Flame, CheckCircle2 } from 'lucide-react';
import { fetchDatabase } from '../services/dbHandler';
import { sendTelegramAlert } from '../services/telegramService';
import toast from 'react-hot-toast';

export const Challenges: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<any[]>([]);
  
  const handleCompleteTask = (task: any) => {
    toast.success(`Task Completed: ${task.title}`);
    sendTelegramAlert(`<b>New Task Completed:</b> ${task.id}`);
    // Optimistic UI update for demo
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, done: true } : t));
  };

  useEffect(() => {
    const loadTasks = async () => {
      const dbTasks = await fetchDatabase('tasks');
      setTasks(dbTasks);
      setLoading(false);
    };
    loadTasks();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text="CHALLENGES" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs">COMPLETE TASKS. EARN STANDING.</div>
      </header>

      {loading ? (
        <div className="text-cyan-500 dark:text-purple-500 text-xs tracking-widest ">
          FETCHING PROTOCOL ENVELOPE...
        </div>
      ) : (
        <div className="space-y-8">
          <div className="border border-gold/30 bg-gold/5 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
             <div>
               <h2 className="text-gold font-bold tracking-widest mb-2 flex items-center gap-2">
                 <Flame size={18} className="text-orange-500" /> ACTIVE STREAK
               </h2>
               <p className="text-xs text-gray-400 max-w-sm">Log in daily to maintain your streak. Bonuses awarded at 3, 7, and 30 days.</p>
             </div>
             <div className="text-4xl font-bold text-white tracking-widest">
               12 <span className="text-sm text-gray-500 uppercase tracking-widest">Days</span>
             </div>
          </div>

          <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3">DAILY PROTOCOLS</h3>
            <div className="space-y-3">
              {tasks.map((c, i) => (
                <div key={c.id || i} onClick={() => !c.done && handleCompleteTask(c)} className={`cursor-pointer flex justify-between items-center p-6 border ${c.done ? 'border-green-500/30 bg-green-500/5' : 'border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md'}`}>
                  <div className="flex items-center gap-3">
                    {c.done ? <CheckCircle2 size={16} className="text-green-500" /> : <div className="w-4 h-4 border border-slate-300 dark:border-gray-600 rounded-xl" />}
                    <span className={`text-sm ${c.done ? 'text-gray-500 line-through' : 'text-white'}`}>{c.title}</span>
                  </div>
                  <span className={`font-bold text-xs ${c.done ? 'text-slate-400 dark:text-gray-600' : 'text-cyan-500 dark:text-purple-500'}`}>{'+' + c.reward} PTS</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
