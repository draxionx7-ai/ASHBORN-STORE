import React, { useState, useRef } from 'react';
import { useAuthStore } from '../store/authStore';
import { useAdminStore } from '../store/adminStore';
import toast from 'react-hot-toast';
import { Copy, UploadCloud, Check } from 'lucide-react';

export const Cart = () => {
  const { credits, addCredits, user } = useAuthStore();
  const { addPaymentRequest, redeemVoucher } = useAdminStore();
  
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [amount, setAmount] = useState('100');
  
  const [voucherCode, setVoucherCode] = useState('');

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

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!screenshot) {
      toast.error('Screenshot Required');
      return;
    }
    
    addPaymentRequest({
      userId: user?.ashId || user?.id || 'UNKNOWN',
      role: user?.role || 'User',
      amount: Number(amount),
      screenshot
    });
    
    toast.success('Payment Request Submitted');
    setScreenshot(null);
    setAmount('100');
  };

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    const result = redeemVoucher(voucherCode);
    if (result.success) {
      addCredits(result.value || 0);
      toast.success(result.message);
      setVoucherCode('');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-[#050508] text-white font-mono mt-12 mb-12">
      
      {/* Current Balance */}
      <div className="mb-8 p-6 border border-purple-500/30 rounded-xl bg-black/40 text-center shadow-[0_0_15px_rgba(168,85,247,0.1)]">
        <h2 className="text-purple-400 font-bold text-[10px] tracking-widest uppercase">// CURRENT BALANCE</h2>
        <p className="text-3xl font-black mt-2 tracking-[0.2em]">{credits} <span className="text-sm text-purple-300">CR</span></p>
      </div>

      {/* Redemption Center */}
      <div className="mb-8 p-6 border border-pink-500/30 rounded-xl bg-black/40 shadow-[0_0_15px_rgba(244,114,182,0.1)]">
        <h2 className="text-pink-400 font-bold text-[10px] tracking-widest uppercase mb-4">// REDEMPTION CENTER</h2>
        <form onSubmit={handleRedeem} className="flex gap-2">
          <input 
            type="text" 
            required
            value={voucherCode} 
            onChange={(e) => setVoucherCode(e.target.value)} 
            placeholder="ENTER VOUCHER CODE..." 
            className="flex-1 bg-black/50 border border-pink-500/30 focus:border-pink-500 p-3 text-white text-xs outline-none rounded-lg uppercase tracking-widest"
          />
          <button type="submit" className="bg-pink-600/20 border border-pink-500 hover:bg-pink-600 hover:text-white text-pink-400 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all">
            REDEEM
          </button>
        </form>
      </div>

      {/* Top-Up Section */}
      <div className="p-6 border border-cyan-500/30 rounded-xl bg-black/40 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
        <h2 className="text-cyan-400 font-bold text-[10px] tracking-widest uppercase mb-6">// MANUAL TOP-UP / CREDIT PURCHASE</h2>
        
        {/* Official UPI ID Box */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-black/50 p-4 rounded-lg border border-cyan-500/20 mb-6">
          <div className="text-center md:text-left">
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">OFFICIAL UPI ID</div>
            <div className="text-lg font-bold text-white tracking-widest">sdaminun@fam</div>
          </div>
          <button onClick={handleCopy} className="flex items-center gap-2 bg-cyan-600/20 hover:bg-cyan-600 border border-cyan-500 text-cyan-400 hover:text-white px-4 py-2 rounded-lg text-xs uppercase font-bold tracking-widest transition-all">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'COPIED' : 'COPY UPI ID'}
          </button>
        </div>

        {/* Pricing List */}
        <div className="mb-6 border border-purple-500/30 rounded-xl bg-purple-900/10 p-4">
          <h3 className="text-[10px] text-purple-400 font-bold uppercase tracking-widest mb-3 text-center">Pricing List</h3>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="border border-purple-500/20 bg-black/40 rounded-lg py-2">
              <span className="block text-xs font-bold text-white">10 Credits</span>
              <span className="block text-[10px] text-purple-300 mt-1">₹1</span>
            </div>
            <div className="border border-purple-500/20 bg-black/40 rounded-lg py-2">
              <span className="block text-xs font-bold text-white">50 Credits</span>
              <span className="block text-[10px] text-purple-300 mt-1">₹5</span>
            </div>
            <div className="border border-purple-500/20 bg-black/40 rounded-lg py-2">
              <span className="block text-xs font-bold text-white">100 Credits</span>
              <span className="block text-[10px] text-purple-300 mt-1">₹10</span>
            </div>
          </div>
        </div>

        {/* Contact to Buy */}
        <div className="flex flex-col items-center mb-6 mt-6">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Need Help? Or To Confirm Purchase:</span>
          <a href="https://t.me/admin" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-purple-900/40 hover:bg-purple-600 border border-purple-500 text-purple-300 hover:text-white px-6 py-3 rounded-xl text-xs uppercase font-bold tracking-widest transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">
            Message Admin on Telegram
          </a>
        </div>

        <form onSubmit={handleSubmitPayment} className="space-y-4">
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">PURCHASE AMOUNT (CREDITS)</label>
            <input required placeholder="10 - 100" value={amount} onChange={e=>setAmount(e.target.value)} type="number" min="1" className="w-full bg-black/50 border border-cyan-500/30 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>
          
          {/* Total Amount Calculation */}
          <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-3 text-center shadow-[0_0_10px_rgba(6,182,212,0.1)]">
            <span className="text-[12px] font-bold text-cyan-400 tracking-widest uppercase">
              Total Amount: <span className="text-white">₹ {(Number(amount) / 10).toFixed(2) || 0}</span>
            </span>
          </div>

          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">UPLOAD TRANSACTION SCREENSHOT</label>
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
            type="submit" 
            className="w-full py-4 mt-2 bg-cyan-600/20 border border-cyan-500 text-cyan-400 hover:bg-cyan-600 hover:text-white rounded-lg text-sm uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
          >
            SUBMIT PAYMENT REQUEST
          </button>
        </form>
      </div>

      {/* Withdrawal Section */}
      <div className="p-6 border border-orange-500/30 rounded-xl bg-black/40 shadow-[0_0_15px_rgba(249,115,22,0.1)] mt-8">
        <h2 className="text-orange-400 font-bold text-[10px] tracking-widest uppercase mb-6">// WITHDRAWAL CENTER</h2>
        
        <form onSubmit={(e) => {
          e.preventDefault();
          toast.success('Withdrawal Request Submitted');
        }} className="space-y-4">
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">WITHDRAWAL AMOUNT (CREDITS)</label>
            <input required placeholder="Min 100" type="number" min="100" className="w-full bg-black/50 border border-orange-500/30 focus:border-orange-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">UPI / PAYMENT ADDRESS</label>
            <input required placeholder="Enter UPI ID or Address" type="text" className="w-full bg-black/50 border border-orange-500/30 focus:border-orange-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>
          
          <button 
            type="submit" 
            className="w-full py-4 mt-2 bg-orange-600/20 border border-orange-500 text-orange-400 hover:bg-orange-600 hover:text-white rounded-lg text-sm uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all"
          >
            REQUEST WITHDRAWAL
          </button>
        </form>

        <div className="mt-8">
          <h3 className="text-[10px] text-gray-400 uppercase tracking-widest mb-4">Withdrawal History</h3>
          <div className="bg-black/50 border border-orange-500/20 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-orange-900/20 text-orange-400">
                <tr>
                  <th className="p-3 font-bold uppercase tracking-widest">Date</th>
                  <th className="p-3 font-bold uppercase tracking-widest">Amount</th>
                  <th className="p-3 font-bold uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-t border-orange-500/10 hover:bg-orange-900/10">
                  <td className="p-3">2026-07-01</td>
                  <td className="p-3">500 CR</td>
                  <td className="p-3 text-green-400">Completed</td>
                </tr>
                <tr className="border-t border-orange-500/10 hover:bg-orange-900/10">
                  <td className="p-3">2026-07-05</td>
                  <td className="p-3">200 CR</td>
                  <td className="p-3 text-yellow-400">Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};
