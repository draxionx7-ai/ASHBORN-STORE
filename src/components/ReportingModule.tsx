import React, { useState } from 'react';
import { handleReportSubmit } from '../lib/reportSystem';
import { useAuthStore } from '../store/authStore';

interface ReportingModuleProps {
  targetUser: string;
  onClose: () => void;
}

export const ReportingModule: React.FC<ReportingModuleProps> = ({ targetUser, onClose }) => {
  const [reason, setReason] = useState('Harassment');
  const [customReason, setCustomReason] = useState('');
  const { user } = useAuthStore();

  const handleReport = () => {
    const finalReason = customReason ? `${reason}: ${customReason}` : reason;
    handleReportSubmit(user?.ashId || 'UNKNOWN', targetUser, reason, finalReason);
    alert("Report sent to Enforcement Engine & WhatsApp!");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[3000]">
      <div className="bg-[#050508] border border-purple-500/30 p-6 rounded-xl w-80 font-mono">
        <h2 className="text-white font-bold mb-4 tracking-widest uppercase">REPORT USER</h2>
        <select 
          className="w-full bg-black text-white p-3 mb-4 border border-purple-500/50 rounded-xl outline-none text-xs"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        >
          <option value="Harassment">Harassment</option>
          <option value="Spam">Spam</option>
          <option value="Policy Violation">Policy Violation</option>
          <option value="Scam">Scam</option>
        </select>
        
        <textarea
          placeholder="Additional details (optional)..."
          value={customReason}
          onChange={(e) => setCustomReason(e.target.value)}
          className="w-full bg-black text-white p-3 mb-4 border border-purple-500/50 rounded-xl outline-none text-xs min-h-[80px]"
        />

        <div className="flex gap-2 mt-2">
          <button onClick={onClose} className="w-1/2 bg-transparent border border-purple-500/30 text-gray-400 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
            CANCEL
          </button>
          <button onClick={handleReport} className="w-1/2 bg-purple-900/40 border border-purple-500 text-purple-400 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-purple-900/60 hover:text-white transition-colors">
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
};
