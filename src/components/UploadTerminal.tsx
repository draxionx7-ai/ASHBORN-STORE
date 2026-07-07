import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { FileBrowserModal } from './FileBrowserModal';
import { UploadCloud, AlertTriangle, ShieldAlert, Trash2, Eye, Download, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock DB for uploads
const mockGlobalUploads: any[] = [];

export const UploadTerminal: React.FC = () => {
  const { role, user } = useAuthStore();
  const { addNotification } = useNotificationStore();
  const [fileType, setFileType] = useState<'video'|'pdf'|''>('');
  const [agreed, setAgreed] = useState(false);
  const [showBrowser, setShowBrowser] = useState(false);
  const [isBanned, setIsBanned] = useState(false);
  const [banTimeRemaining, setBanTimeRemaining] = useState(0);
  const [title, setTitle] = useState('');
  const [uploads, setUploads] = useState<any[]>(mockGlobalUploads);
  
  useEffect(() => {
    let interval: any;
    if (isBanned && banTimeRemaining > 0) {
      interval = setInterval(() => {
        setBanTimeRemaining(prev => {
          if (prev <= 1) {
            setIsBanned(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBanned, banTimeRemaining]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (role === 'User' || isBanned || !agreed) return;
    
    // Bot Check Mock
    const mockNSFW = Math.random() > 0.8; // 20% chance of failing AI scan
    if (mockNSFW) {
      setIsBanned(true);
      setBanTimeRemaining(300); // 5 minutes
      alert("AI SCAN DETECTED PROHIBITED CONTENT. 5-MINUTE UPLOAD BAN APPLIED.");
      return;
    }
    
    if (title && fileType) {
       const newUpload = {
         id: Date.now(),
         title,
         type: fileType,
         uploader: user?.email || 'Unknown',
         date: new Date().toISOString()
       };
       mockGlobalUploads.push(newUpload);
       setUploads([...mockGlobalUploads]);
       setTitle('');
       setFileType('');
       setAgreed(false);
       addNotification(`[UPLOAD SUCCESS] ${title} uploaded successfully by ${user?.email}`);
       alert("UPLOAD SUCCESSFUL.");
    } else {
       alert("Provide title and file type.");
    }
  };

  const isKing = role === 'Operator' || role === 'King'; // Assuming Operator/King has admin privs, prompt says 'King' role. We will add 'King' role logic.

  return (
    <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6 font-mono mb-8 relative group overflow-hidden">
      <div className="absolute inset-0 bg-cyan-900/20 dark:bg-purple-900/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      
      <h2 className="text-cyan-500 dark:text-purple-500 text-sm tracking-widest uppercase font-bold mb-6 flex items-center gap-2">
        <UploadCloud size={16} /> SECURE UPLOAD TERMINAL
      </h2>

      {role === 'User' ? (
        <div className="flex flex-col items-center justify-center py-10 border border-red-900/50 bg-red-950/20 text-red-500">
          <ShieldAlert size={32} className="mb-2" />
          <p className="font-bold tracking-widest">ACCESS DENIED</p>
          <p className="text-xs text-red-400 mt-1">Upgrade to Seller role to transmit data.</p>
        </div>
      ) : isBanned ? (
        <div className="flex flex-col items-center justify-center py-10 border border-red-900/50 bg-red-950/20 text-red-500">
          <AlertTriangle size={32} className="mb-2 " />
          <p className="font-bold tracking-widest">UPLOAD BAN ACTIVE</p>
          <p className="text-xs text-red-400 mt-1">TIME REMAINING: {formatTime(banTimeRemaining)}</p>
        </div>
      ) : (
        <div className="space-y-4 relative z-10">
          <div>
             <input 
               type="text" 
               placeholder="TRANSMISSION TITLE..." 
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 text-cyan-500 dark:text-purple-500 text-xs outline-none focus:border-cyan-500/40 dark:border-purple-500/40 transition-colors placeholder-slate-700" 
             />
          </div>
          
          
          <div className="flex gap-4 items-center text-xs text-gray-400">
             <span>Format:</span>
             <label className="flex items-center gap-1 cursor-pointer hover:text-cyan-500 dark:text-purple-500">
               <input type="radio" name="format" checked={fileType==='video'} onChange={() => setFileType('video')} className="accent-cyan-500" /> VIDEO
             </label>
             <label className="flex items-center gap-1 cursor-pointer hover:text-cyan-500 dark:text-purple-500">
               <input type="radio" name="format" checked={fileType==='pdf'} onChange={() => setFileType('pdf')} className="accent-cyan-500" /> PDF
             </label>
             <span className="text-[9px] text-cyan-500 dark:text-purple-500 ml-auto">(Images only allowed as thumbnails)</span>
          </div>

          <div className="flex items-center gap-6 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 bg-[#0a0a0e]/90 backdrop-blur-md">
             <span className="text-xs text-gray-400">Thumbnail (Optional):</span>
             <input type="file" accept="image/*" className="text-xs text-cyan-500 dark:text-purple-500 file:bg-cyan-900/20 dark:bg-purple-900/20 file:border-none file:text-cyan-500 dark:text-purple-500 file:px-2 file:py-1 file:cursor-pointer" />
          </div>


          <div className="flex items-start gap-6 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 bg-[#0a0a0e]/90 backdrop-blur-md">
             <input 
               type="checkbox" 
               checked={agreed}
               onChange={(e) => setAgreed(e.target.checked)}
               className="mt-1 accent-cyan-500 bg-[#0a0a0e]/90 backdrop-blur-md border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)]" 
             />
             <p className="text-[10px] text-gray-500 leading-tight">
               I AGREE TO THE TRANSMISSION PROTOCOL. STRICTLY NO 18+ CONTENT. PROFANITY ALLOWED IN FILE CONTENTS ONLY. VIOLATION RESULTS IN INSTANT BAN.
             </p>
          </div>

          <div 
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            onClick={() => handleFileDrop({ preventDefault: () => {} } as any)}
            className={`border-2 border-dashed ${agreed ? 'border-cyan-500/40 dark:border-purple-500/40 hover:border-cyan-500/40 dark:border-purple-500/40 dark:hover:border-purple-400 hover:bg-cyan-900/20 dark:bg-purple-900/20 cursor-pointer' : 'border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md/50 cursor-not-allowed opacity-50'} p-6 flex flex-col items-center justify-center transition-all ease-out`}
          >
            <UploadCloud size={24} className={agreed ? "text-cyan-500 dark:text-purple-500 mb-2" : "text-gray-600 mb-2"} />
            <p className={`text-xs tracking-widest ${agreed ? "text-cyan-500 dark:text-purple-500" : "text-gray-600"}`}>
               {agreed ? "DRAG & DROP SECURE FILES HERE" : "AGREE TO TERMS TO UNLOCK"}
            </p>
          </div>
        </div>
      )}

      {/* KING'S OVERRIDE */}
      {role === 'King' && (
        <div className="mt-8 border-t border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pt-6 relative z-10">
          <h3 className="text-yellow-500 text-xs tracking-widest uppercase font-bold mb-4 flex items-center gap-2">
            <ShieldAlert size={14} /> KING'S SUPREME OVERRIDE
          </h3>
          {uploads.length === 0 ? (
            <p className="text-gray-600 text-xs">NO ACTIVE UPLOADS IN DATABASE.</p>
          ) : (
            <div className="space-y-2">
              {uploads.map((u) => (
                <div key={u.id} className="flex items-center justify-between border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md p-6">
                  <div className="flex items-center gap-3 text-xs">
                     <span className="text-yellow-400 uppercase">[{u.type}]</span>
                     <span className="text-white">{u.title}</span>
                     <span className="text-gray-600 text-[10px] ml-4">by <Link to={`/user/${u.uploader}`} className="text-cyan-500 dark:text-purple-500 hover:underline">{u.uploader}</Link></span>
                  </div>
                  <div className="flex items-center gap-2">
                     <button onClick={() => setShowBrowser(true)} className="text-cyan-500 dark:text-purple-500 hover:text-cyan-500 dark:text-purple-500 transition-colors p-1" title="View/Download">
                       <Eye size={14} />
                     </button>
                     <button 
                       onClick={() => setUploads(uploads.filter(x => x.id !== u.id))}
                       className="text-red-500 hover:text-red-300 transition-colors p-1" title="1-Click Delete"
                     >
                       <Trash2 size={14} />
                     </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {showBrowser && <FileBrowserModal onClose={() => setShowBrowser(false)} />}
    </div>
  );
};
