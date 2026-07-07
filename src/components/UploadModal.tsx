import React, { useState, useRef } from 'react';
import { sendTelegramAlert } from '../services/telegramService';
import { X, UploadCloud, Image as ImageIcon } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const UploadModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { user } = useAuthStore();
  const [selectedCat, setSelectedCat] = useState('');
  const [paymentType, setPaymentType] = useState('FREE');
  const [currencyType, setCurrencyType] = useState('points');
  const [price, setPrice] = useState('0');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const fileRef = useRef<HTMLInputElement>(null);

  const isVerified = ['King', 'Operator'].includes(user?.role || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Telegram alert
    const user = useAuthStore.getState().user;
    sendTelegramAlert(`📤 NEW PRODUCT UPLOAD:
User: ${user?.username || 'UNKNOWN'}
Title: ${title}
Category: ${selectedCat}
Type: ${paymentType}`);
    
    setTimeout(() => {
      setLoading(false);
      setMessage(isVerified ? 'SUCCESS: DIRECT PUBLISH EXECUTED.' : 'SUCCESS: SUBMITTED FOR PENDING REVIEW.');
      setTimeout(onClose, 2000);
    }, 1500);
  };

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnail(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050508]/90 backdrop-blur-md p-4">
      <div className="w-full max-w-lg bg-[#050508] border border-purple-500/50 rounded-xl p-6 relative shadow-[0_0_20px_rgba(168,85,247,0.2)] animate-in zoom-in duration-300 font-mono text-white flex flex-col gap-4 max-h-[90vh] overflow-y-auto no-scrollbar">
        {/* Back Button & Category Box */}
        <button onClick={onClose} className="w-fit mb-2 px-4 py-2 bg-black/30 border border-purple-500/50 rounded-lg hover:bg-purple-900/20 text-xs font-bold tracking-widest uppercase transition-colors">
          BACK
        </button>
        
        <div className="p-4 border border-purple-500/50 bg-black/40 rounded-xl flex flex-wrap justify-center gap-4">
          {['TOOLS', 'MOD APK', 'CHEATS', 'COURSES'].map(cat => (
            <span 
              key={cat} 
              onClick={() => setSelectedCat(cat)}
              className={`text-sm font-bold cursor-pointer transition-all uppercase ${selectedCat === cat ? 'drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] scale-110' : 'opacity-70 hover:opacity-100'}`}
              style={{
                backgroundImage: cat === 'TOOLS' ? 'linear-gradient(to right, #22d3ee, #0284c7)' :
                                 cat === 'MOD APK' ? 'linear-gradient(to right, #f472b6, #db2777)' :
                                 cat === 'CHEATS' ? 'linear-gradient(to right, #facc15, #ca8a04)' :
                                 'linear-gradient(to right, #4ade80, #16a34a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent'
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Payment Type Selector */}
        <div className="flex gap-4">
          <button 
            type="button"
            onClick={() => setPaymentType('FREE')}
            className={`flex-1 py-2 text-xs font-bold tracking-widest uppercase rounded-lg transition-all ${paymentType === 'FREE' ? 'bg-green-600/20 border-2 border-green-500 text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'bg-black/40 border border-green-500/30 text-green-500/50 hover:bg-green-600/10'}`}
          >
            FREE (Default)
          </button>
          <button 
            type="button"
            onClick={() => setPaymentType('PAID')}
            className={`flex-1 py-2 text-xs font-bold tracking-widest uppercase rounded-lg transition-all ${paymentType === 'PAID' ? 'bg-purple-600/20 border-2 border-purple-500 text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]' : 'bg-black/40 border border-purple-500/30 text-purple-500/50 hover:bg-purple-600/10'}`}
          >
            PAID (Points/Credit)
          </button>
        </div>
        
        {paymentType === 'PAID' && (
          <div className="flex gap-4 mt-3 mb-2 w-full">
            <div
              onClick={() => setCurrencyType('points')}
              className={`flex-1 py-2 text-center rounded-lg border cursor-pointer transition-all text-sm font-medium ${currencyType === 'points' ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
            >
              Points
            </div>
            <div
              onClick={() => setCurrencyType('credits')}
              className={`flex-1 py-2 text-center rounded-lg border cursor-pointer transition-all text-sm font-medium ${currencyType === 'credits' ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
            >
              Credits
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {paymentType === 'PAID' && (
            <div>
              <label className="block text-[10px] text-purple-400 uppercase tracking-widest mb-1">{currencyType === 'points' ? 'PRICE (POINTS)' : 'PRICE (CREDITS)'}</label>
              <input required value={price} onChange={e=>setPrice(e.target.value)} type="number" min="1" className="w-full bg-black/40 border border-purple-500/30 focus:border-purple-400 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
            </div>
          )}

          <div>
            <label className="block text-[10px] text-purple-400 uppercase tracking-widest mb-1">TITLE</label>
            <input required value={title} onChange={e=>setTitle(e.target.value)} type="text" placeholder="Data package name..." className="w-full bg-black/40 border border-purple-500/30 focus:border-purple-400 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>

          <div>
            <label className="block text-[10px] text-purple-400 uppercase tracking-widest mb-1">PAYLOAD DESCRIPTION</label>
            <textarea required value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Payload description..." className="w-full bg-black/40 border border-purple-500/30 focus:border-purple-400 p-4 text-white text-xs outline-none rounded-lg min-h-[80px] transition-colors" />
          </div>

          <div>
            <label className="block text-[10px] text-purple-400 uppercase tracking-widest mb-1">ADD THUMBNAIL</label>
            <div 
              onClick={() => fileRef.current?.click()}
              className="w-full h-24 border border-dashed border-purple-500/50 bg-black/40 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-900/20 transition-all overflow-hidden relative"
            >
              {thumbnail ? (
                 <img src={thumbnail} alt="Thumbnail preview" className="w-full h-full object-cover" />
              ) : (
                <>
                  <ImageIcon size={24} className="text-purple-500/50 mb-2" />
                  <span className="text-[10px] text-purple-400/50 uppercase tracking-widest">TAP TO UPLOAD IMAGE</span>
                </>
              )}
            </div>
            <input type="file" ref={fileRef} accept="image/*" onChange={handleThumbnailUpload} className="hidden" />
          </div>

          <div className="border border-dashed border-purple-500/50 p-6 rounded-lg flex flex-col items-center justify-center text-purple-500/50 hover:text-purple-400 hover:border-purple-400 cursor-pointer transition-colors bg-black/40 mt-2">
            <UploadCloud size={32} className="mb-2" />
            <span className="text-[10px] uppercase tracking-widest">DRAG & DROP SECURE DATA</span>
          </div>

          <button 
            type="submit" 
            disabled={loading || !selectedCat}
            className="w-full py-4 mt-2 bg-purple-600/20 border border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white rounded-lg text-sm uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'UPLOADING...' : 'TRANSMIT SECURE PAYLOAD'}
          </button>
          
          {message && (
             <div className="text-center text-[10px] uppercase tracking-widest text-green-400 mt-2 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">
               {message}
             </div>
          )}
        </form>
      </div>
    </div>
  );
};
