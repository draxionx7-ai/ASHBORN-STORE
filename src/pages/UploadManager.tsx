import React, { useState } from 'react';
import { UploadCloud, File, Calendar, ShieldAlert } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { GlitchTitle } from '../components/GlitchTitle';

export const UploadManager: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const role = user?.role?.toUpperCase() || '';
  
  const initialCategory = location.state?.category || 'MARKETPLACE';

  const [category, setCategory] = useState(initialCategory);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('0');
  const [accessType, setAccessType] = useState('LIFETIME');
  const [expiryDate, setExpiryDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  
  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };


  if (!['KING', 'OPERATOR', 'SELLER'].includes(role)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center animate-in fade-in">
        <ShieldAlert size={64} className="text-red-500 mb-4 animate-pulse" />
        <h2 className="text-red-500 font-mono text-xl tracking-widest font-bold">ACCESS DENIED</h2>
        <p className="text-gray-500 font-mono mt-2 text-xs">UNAUTHORIZED ROLE: {role}</p>
        <button onClick={() => navigate(-1)} className="mt-6 border border-cyan-500/40 text-cyan-500 px-6 py-2 rounded-xl text-xs hover:bg-cyan-900/20">RETURN</button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('PAYLOAD DEPLOYED SUCCESSFULLY.', {
        style: { background: '#0a0a0e', color: '#22d3ee', border: '1px solid #22d3ee' }
      });
      navigate(-1);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <div className="flex items-center gap-3">
          <UploadCloud size={32} className="text-cyan-500 dark:text-purple-500" />
          <GlitchTitle text="UPLOAD HUB" className="text-3xl md:text-5xl text-cyan-500 dark:text-purple-500" />
        </div>
        <div className="text-gray-500 text-xs uppercase tracking-widest font-mono">GLOBAL CONTENT DISTRIBUTION MODULE.</div>
      </header>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box rounded-xl p-8 shadow-[0_0_15px_rgba(0,0,0,0.1)] font-mono space-y-6">
        <div>
          <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">TARGET SECTOR</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-xl">
            <option value="MARKETPLACE">MARKETPLACE</option>
            <option value="FREE">FREE VAULT</option>
            <option value="PAID">PAID VAULT</option>
            <option value="COURSES">COURSES & MODULES</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">PAYLOAD TITLE</label>
          <input required value={title} onChange={e=>setTitle(e.target.value)} type="text" placeholder="Designation..." className="w-full bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-xl" />
        </div>

        
        {/* THUMBNAIL UPLOAD */}
        <div>
          <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">THUMBNAIL / ICON</label>
          <label className="w-full h-32 border border-dashed border-cyan-500/40 dark:border-purple-500/40 bg-[#050508] rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 hover:bg-cyan-900/20 transition-all overflow-hidden relative">
            {thumbnailUrl ? (
               <img src={thumbnailUrl} alt="Thumbnail preview" className="w-full h-full object-contain" />
            ) : (
              <>
                <UploadCloud size={32} className="text-cyan-500/50 mb-2" />
                <span className="text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest">TAP TO UPLOAD THUMBNAIL</span>
              </>
            )}
            <input type="file" accept="image/*" onChange={handleThumbnailUpload} className="hidden" />
          </label>
        </div>

        <div>
          <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">DESCRIPTION</label>
          <textarea required value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Payload specifications..." className="w-full bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-xl min-h-[100px]" />
        </div>

        {(category === 'PAID' || category === 'MARKETPLACE' || category === 'COURSES') && (
          <div>
            <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">PRICE ($ OR PTS)</label>
            <input required value={price} onChange={e=>setPrice(e.target.value)} type="number" min="0" step="1" className="w-full bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-xl" />
          </div>
        )}

        <div className="z-50 relative mt-4">
          <label className="block text-[10px] text-purple-500 uppercase tracking-widest mb-2 font-bold">UPLOAD SECURE DATA</label>
          <div className="border border-purple-500/80 bg-purple-900/30 p-10 rounded-xl flex flex-col items-center justify-center text-purple-300 hover:text-white hover:bg-purple-900/60 hover:border-purple-400 cursor-pointer transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] z-50">
            <UploadCloud size={48} className="mb-4 text-purple-400 animate-pulse" />
            <span className="text-xl md:text-2xl uppercase tracking-widest font-black text-white">UPLOAD SECURE DATA</span>
            <span className="text-xs text-purple-400 mt-2 font-mono">CLICK TO BROWSE OR DRAG FILE HERE</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">ACCESS TYPE</label>
            <select value={accessType} onChange={e => setAccessType(e.target.value)} className="w-full bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-xl">
              <option value="LIFETIME">LIFETIME ACCESS</option>
              <option value="TEMPORARY">EXPIRING ACCESS</option>
            </select>
          </div>
          {accessType === 'TEMPORARY' && (
            <div>
              <label className="block text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-2">EXPIRY DATE</label>
              <div className="relative">
                <input required={accessType === 'TEMPORARY'} value={expiryDate} onChange={e=>setExpiryDate(e.target.value)} type="date" className="w-full bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-xl" />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-500 dark:text-purple-500 pointer-events-none" size={16} />
              </div>
            </div>
          )}
        </div>



        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-4 mt-6 bg-gradient-to-r from-cyan-500 to-cyan-700 dark:from-purple-500 dark:to-purple-700 text-white rounded-xl text-xs uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all hover:scale-[1.01]"
        >
          {loading ? 'DEPLOYING...' : 'TRANSMIT SECURE PAYLOAD'}
        </button>
      </form>
    </div>
  );
};
