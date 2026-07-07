import React, { useState } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { LifeBuoy, FileText, Send } from 'lucide-react';

export const Support: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text="SUPPORT NODE" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs">CREATE AND TRACK SERVICE TICKETS.</div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 rounded-xl overflow-hidden">
          <h2 className="text-cyan-500 dark:text-purple-500 text-xs tracking-widest uppercase font-bold mb-6 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pb-2 flex items-center gap-6">
            <FileText size={14} /> NEW TICKET
          </h2>
          
          {submitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="text-green-500 font-bold mb-2">TICKET SUBMITTED SUCCESSFULLY</div>
              <div className="text-gray-500 text-xs">A support operator will respond shortly.</div>
              <button onClick={() => setSubmitted(false)} className="mt-6 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] px-4 py-2 rounded-xl text-[10px] text-gray-400 hover:text-white uppercase tracking-widest">
                CREATE ANOTHER TICKET
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">SUBJECT</label>
                <input type="text" required className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
              </div>
              
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">CATEGORY</label>
                <select className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 text-white text-xs outline-none focus:border-primary transition-colors font-mono rounded-xl">
                  <option value="billing">BILLING & PAYMENTS</option>
                  <option value="technical">TECHNICAL ISSUE</option>
                  <option value="report">REPORT USER/ITEM</option>
                  <option value="other">OTHER</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">DESCRIPTION</label>
                <textarea required rows={5} className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 text-white text-xs outline-none focus:border-primary transition-colors font-mono resize-none rounded-xl"></textarea>
              </div>

              <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400 text-white font-bold text-xs uppercase tracking-widest p-4 mt-4 hover:bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400/90 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl">
                <Send size={14} /> {loading ? 'TRANSMITTING...' : 'SUBMIT TICKET'}
              </button>
            </form>
          )}
        </div>

        <div className="md:col-span-1 space-y-6">
          <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 flex flex-col justify-center items-center text-center h-48 group cursor-pointer transition-all ease-out duration-1000 hover:border-cyan-500/40 dark:border-purple-500/40 active:border-cyan-500/40 dark:border-purple-500/40 active:shadow-[0_0_20px_rgba(168,85,247,0.5),inset_0_0_10px_rgba(168,85,247,0.2)] rounded-xl">
            <LifeBuoy size={24} className="text-cyan-500 dark:text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
            <div className="font-bold mb-1">LIVE CHAT</div>
            <div className="text-gray-500 text-[10px]">CURRENT WAIT TIME: ~2 MINS</div>
          </div>
          
          <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 rounded-xl overflow-hidden">
            <h2 className="text-gray-400 text-xs tracking-widest uppercase font-bold mb-4 border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pb-2">
              // RECENT TICKETS
            </h2>
            <div className="text-slate-400 dark:text-gray-600 text-xs text-center py-4">NO ACTIVE TICKETS</div>
          </div>
        </div>
      </div>
    </div>
  );
};
