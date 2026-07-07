import React, { useState, useRef } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { useAuthStore } from '../store/authStore';
import { useAdminStore } from '../store/adminStore';
import { useNotificationStore } from '../store/notificationStore';
import { IndianRupee, Check, Copy, UploadCloud, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const TIERS = [
  { credits: 100, price: 30, popular: false },
  { credits: 500, price: 120, popular: true, discount: "20% OFF" },
  { credits: 1000, price: 200, popular: false, discount: "33% OFF" },
];

export const BuyCredits: React.FC = () => {
  const { user } = useAuthStore();
  const { addPaymentRequest } = useAdminStore();
  const { addNotification } = useNotificationStore();

  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'waiting'>('idle');
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('sdaminun@fam');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('UPI ID Copied');
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCheckout = () => {
    if (selectedTier === null) {
      toast.error("Select an allocation first.");
      return;
    }
    
    if (!screenshot) {
      toast.error('Screenshot Required');
      return;
    }

    const tier = TIERS[selectedTier];
    
    addPaymentRequest({
      userId: user?.ashId || user?.id || 'UNKNOWN',
      role: user?.role || 'User',
      amount: tier.credits,
      screenshot
    });

    setStatus('waiting');
    toast.success('Payment Request Submitted');
    addNotification(`[FINANCE] Payment of ₹${tier.price} for ${tier.credits} CR is pending verification.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text="EXCHANGE" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs font-mono">ACQUIRE PREMIUM CREDITS VIA UPI.</div>
      </header>
      
      {status === 'waiting' ? (
        <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box bg-yellow-950/20 p-6 flex flex-col items-center justify-center text-center font-mono space-y-4 shadow-[0_0_15px_rgba(234,179,8,0.1)] rounded-xl">
          <AlertCircle size={48} className="text-yellow-500 " />
          <h2 className="text-xl text-yellow-400 font-bold uppercase tracking-widest">Waiting for Approval</h2>
          <p className="text-xs text-yellow-500/70 max-w-md">
            Your transaction screenshot has been submitted. The Operator will verify the UPI transfer. 
            Credits will be allocated automatically upon approval.
          </p>
          <button 
            onClick={() => {
              setStatus('idle');
              setScreenshot(null);
              setSelectedTier(null);
            }}
            className="mt-6 border border-cyan-500/40 dark:border-purple-500/40 interactive-box px-6 py-2 text-yellow-500 text-xs hover:bg-yellow-500/10 transition-colors uppercase tracking-widest rounded"
          >
            Return to Exchange
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono">
          <div className="space-y-4">
            <h3 className="text-cyan-500 dark:text-purple-500 text-sm tracking-widest uppercase font-bold border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pb-2">Select Allocation</h3>
            <div className="grid gap-4">
              {TIERS.map((tier, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedTier(idx)}
                  className={`border p-6 cursor-pointer transition-all ease-out flex justify-between items-center rounded-xl ${selectedTier === idx ? 'border-cyan-500 bg-cyan-900/30 shadow-[0_0_15px_rgba(6,182,212,0.3)]' : 'border-cyan-500/30 bg-[#0a0a0e]/90 backdrop-blur-md hover:border-cyan-400/60 shadow-[0_0_15px_rgba(0,0,0,0.1)]'}`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-white font-bold text-lg tracking-widest">{tier.credits} CR</span>
                    {tier.discount && <span className="text-[10px] text-green-400 uppercase tracking-widest">{tier.discount}</span>}
                  </div>
                  <div className="flex items-center gap-1 text-cyan-400">
                    <IndianRupee size={16} />
                    <span className="text-xl font-bold">{tier.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-cyan-500 dark:text-purple-500 text-sm tracking-widest uppercase font-bold border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] pb-2">Secure Checkout</h3>
            
            <div className="border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)] rounded-xl bg-[#0a0a0e]/90 backdrop-blur-md p-6 space-y-6 relative">
              {selectedTier === null && (
                <div className="absolute inset-0 z-10 bg-[#0a0a0e]/90 backdrop-blur-sm rounded-xl flex items-center justify-center border border-cyan-500/40">
                  <span className="text-gray-500 text-xs tracking-widest uppercase font-bold">Select an allocation first</span>
                </div>
              )}
              
              {/* Custom UPI Payment Banner Placeholder */}
              <div className="w-full aspect-[2/1] bg-gradient-to-br from-cyan-900/40 via-purple-900/40 to-black border-2 border-dashed border-cyan-500/50 rounded-xl flex flex-col items-center justify-center mb-6 relative overflow-hidden">
                 <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(6,182,212,0.1)_50%,transparent_75%)] bg-[length:10px_10px]"></div>
                 <span className="text-cyan-300 font-black tracking-[0.3em] uppercase text-lg md:text-xl drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] z-10 text-center">ASHBORN SECURE PAY</span>
                 <span className="text-gray-400 text-[10px] tracking-widest mt-2 z-10">SCAN QR CODE TO PAY</span>
              </div>

              <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-black/50 p-4 rounded-lg border border-cyan-500/20">
                <div className="text-center md:text-left">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest">OFFICIAL UPI ID</div>
                  <div className="text-lg font-bold text-white tracking-widest">sdaminun@fam</div>
                </div>
                <button onClick={handleCopy} className="flex items-center gap-2 bg-cyan-600/20 hover:bg-cyan-600 border border-cyan-500 text-cyan-400 hover:text-white px-4 py-2 rounded-lg text-xs uppercase font-bold tracking-widest transition-all">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'COPIED' : 'COPY UPI ID'}
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-gray-400 uppercase tracking-widest">Total Amount</span>
                  <span className="font-bold text-cyan-400 flex items-center"><IndianRupee size={14} /> {selectedTier !== null ? TIERS[selectedTier].price : '0'}</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2">UPLOAD TRANSACTION SCREENSHOT</label>
                <div 
                  onClick={() => fileRef.current?.click()}
                  className="w-full h-32 border border-dashed border-cyan-500/50 bg-black/40 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-cyan-400 hover:bg-cyan-900/20 transition-all overflow-hidden relative"
                >
                  {screenshot ? (
                     <img src={screenshot} alt="Screenshot preview" className="w-full h-full object-contain" />
                  ) : (
                    <>
                      <UploadCloud size={32} className="text-cyan-500/50 mb-2" />
                      <span className="text-[10px] text-cyan-400/50 uppercase tracking-widest">TAP TO UPLOAD PROOF</span>
                    </>
                  )}
                </div>
                <input type="file" ref={fileRef} accept="image/*" onChange={handleScreenshotUpload} className="hidden" />
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full py-4 mt-2 bg-cyan-600/20 border border-cyan-500 text-cyan-400 hover:bg-cyan-600 hover:text-white rounded-lg text-sm uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
              >
                SUBMIT PAYMENT REQUEST
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
