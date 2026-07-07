import { supabase } from "../lib/supabase";
import React, { useState, useRef, useEffect } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { useAuthStore } from '../store/authStore';
import { useAdminStore } from '../store/adminStore';
import toast from 'react-hot-toast';
import { sendTelegramAlert } from '../services/telegramService';
import { useNotificationStore } from '../store/notificationStore';
// from '../store/authStore';
import { Copy, Upload, Bell, UploadCloud, User as UserIcon, Check, Share2 } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const Profile: React.FC = () => {
  const location = useLocation();
  const { user, updateUserProfile, avatarUrl, setAvatar, loginStreak } = useAuthStore();
  const { notifications, markAsRead } = useNotificationStore();
  const { redeemVoucher } = useAdminStore();
  const [voucherCode, setVoucherCode] = useState('');
  const handleRedeemVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherCode) return;
    const result = redeemVoucher(voucherCode);
    if (result.success) {
      useAuthStore.getState().addCredits(result.value || 0);
      toast.success(result.message);
      setVoucherCode('');
    } else {
      toast.error(result.message);
    }
  };
  useEffect(() => {
    if (location.hash === '#upload-hub') {
      const el = document.getElementById('upload-hub');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location.hash]);

  
  const [displayId, setDisplayId] = useState('ASH-UNKNOWN');

  useEffect(() => {
    // 2. DATABASE INTEGRATION: Simulate reading from Web Database (using localStorage)
    let currentId = localStorage.getItem('ashborn_system_id');
    
    if (!currentId || currentId === 'ASH-UNKNOWN') {
      const alias = (user?.alias || user?.username || 'USER').toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 8);
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      let rLetters = '';
      for(let i = 0; i < 4; i++) rLetters += letters.charAt(Math.floor(Math.random() * letters.length));
      const rNums = Math.floor(10 + Math.random() * 90);
      // 1. HYBRID ID GENERATION
      currentId = `ASH-${alias}-${rLetters}${rNums}`;
      
      const saveIdentityToDatabase = (id) => {
         // Simulate saving to database
         localStorage.setItem('ashborn_system_id', String(id));
      };
      saveIdentityToDatabase(currentId);
    }
    
    // 4. UI BINDING
    setDisplayId(currentId);
    
    // 3. PERSISTENCE
    if (user && (!user.ashId || user.ashId === 'ASH-UNKNOWN' || user.ashId !== currentId)) {
      updateUserProfile({ ashId: currentId, systemId: currentId });
    }
  }, [user, updateUserProfile]);

  const [isEditingAlias, setIsEditingAlias] = useState(false);
  const [tempAlias, setTempAlias] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  
  const handleEditAliasClick = () => {
    if (user?.lastAliasUpdate && Date.now() - user.lastAliasUpdate < 3 * 24 * 60 * 60 * 1000) {
      showToast("🛑 PROTOCOL DENIED: Identity mutation locked. You may only re-forge your Alias once every 72 hours.");
      return;
    }
    setTempAlias(user?.username || '');
    setIsEditingAlias(true);
  };

  const handleSaveAlias = () => {
    if (tempAlias.length < 3) {
      showToast("⚠️ Alias must be at least 3 characters long.");
      return;
    }
    updateUserProfile({ username: tempAlias, lastAliasUpdate: Date.now() });
    setIsEditingAlias(false); showToast("Alias updated successfully.");
  };

  
  const [token, setToken] = useState('');
  const [upgrading, setUpgrading] = useState(false);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  
  const [bioInput, setBioInput] = useState(user?.bio || '');
  const [isEditingBio, setIsEditingBio] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopyId = () => {
    if (displayId) {
      navigator.clipboard.writeText(displayId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUserProfile({ avatar: reader.result as string });
        setLocalAvatarUrl(reader.result as string);
        localStorage.setItem('avatar', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };


  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const navigate = useNavigate();
  const [usernameInput, setUsernameInput] = useState(localStorage.getItem('username') || user?.username || '');
  const [localAvatarUrl, setLocalAvatarUrl] = useState(localStorage.getItem('avatar') || user?.avatar || '');

  useEffect(() => {
    if (!user?.username && localStorage.getItem('username')) {
       useAuthStore.getState().setUser({ ...user!, username: localStorage.getItem('username') });
    }
    if (!user?.avatar && localStorage.getItem('avatar')) {
       useAuthStore.getState().setUser({ ...user!, avatar: localStorage.getItem('avatar') });
    }
  }, [user]);

  const generateUsername = () => {
    const prefixes = ['Shadow', 'Cyber', 'Nova', 'Neon', 'Void', 'Phantom', 'Ghost', 'Zero'];
    const suffixes = ['99', 'X', 'Prime', 'Zero', 'Flux', '77', 'Net'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    setUsernameInput(`${prefix}_${suffix}`);
  };

  
  const handleSaveUsername = async () => {
    if (usernameInput.trim()) {
      try {
        // Check against user database for duplicates
        const { data, error } = await supabase.from('users').select('id').eq('username', usernameInput).single();
        if (data && data.id !== user?.id) {
          alert('ERROR: Username already taken by another user.');
          return;
        }
      } catch (e) {
        // Fallback for mock if table doesn't exist
      }
      
      useAuthStore.getState().setUser({ ...user!, username: usernameInput });
      localStorage.setItem('username', usernameInput);
      setIsEditingUsername(false);
    }
  };


  const handleSaveBio = () => {
    updateUserProfile({ bio: bioInput });
    setIsEditingBio(false);
  };

  const handleUpgrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) return;
    
    setUpgrading(true);
    setMessage('VALIDATING TOKEN...');
    
    setTimeout(() => {
      try {
        const stored = localStorage.getItem('referral_codes');
        if (stored) {
          const currentCodes = JSON.parse(stored);
          const foundCode = currentCodes.find((c: any) => c.code === token.trim());
          if (foundCode) {
            if (foundCode.status !== 'ACTIVE') {
              setMessage('ERROR: TOKEN REVOKED OR INACTIVE.');
              setUpgrading(false);
              return;
            }
            if (foundCode.max_uses !== 999999 && foundCode.current_uses >= foundCode.max_uses) {
              setMessage('ERROR: TOKEN REDEMPTION LIMIT REACHED.');
              setUpgrading(false);
              return;
            }
            
            // Apply upgrade
            useAuthStore.getState().setRole(foundCode.role);
            
            // Update token usage
            const newCodes = currentCodes.map((c: any) => 
              c.code === token.trim() ? { ...c, current_uses: c.current_uses + 1 } : c
            );
            localStorage.setItem('referral_codes', JSON.stringify(newCodes));
            
            setMessage('SUCCESS: CLEARANCE LEVEL ELEVATED.');
            setToken('');
          } else {
            setMessage('ERROR: INVALID TOKEN.');
          }
        } else {
          setMessage('ERROR: NO TOKENS IN SYSTEM.');
        }
      } catch(err) {
        setMessage('ERROR: SYSTEM FAILURE.');
      }
      setUpgrading(false);
    }, 1000);
  };

    const systemId = user?.systemId || user?.id || "GUEST";
  const referralLink = `https://ashborn.net/ref/${systemId}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <button onClick={() => navigate('/')} className="self-start text-xs font-bold tracking-widest text-cyan-500 hover:text-cyan-400 border border-cyan-500/30 px-4 py-2 rounded-lg bg-cyan-900/10 transition-colors">&larr; RETURN TO DASHBOARD</button>
        <GlitchTitle text="USER CELL" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs font-mono">IDENTITY CONTEXT.</div>
      </header>
      <div className="flex flex-col gap-6 font-mono">
        {/* 1. Identity Data */}
        <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-xl p-6 shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] overflow-hidden">
             <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3">IDENTITY DATA</h3>
             <div className="flex flex-col md:flex-row gap-8">
               <div className="flex items-start gap-6 mb-6 md:mb-0">
                  <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className={`w-24 h-24 rounded-xl border ${user?.role?.toUpperCase() === 'KING' || user?.role?.toUpperCase() === 'ADMIN' ? 'border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.3)]' : 'border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.15)]'} overflow-hidden flex items-center justify-center bg-[#050508] transition-colors`}>
                      <img src={localAvatarUrl || avatarUrl || user?.avatar || localStorage.getItem('avatar') || `https://api.dicebear.com/7.x/bottts/svg?seed=${displayId || 'ASHBORN'}&baseColor=a855f7`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-[#0a0a0e]/90 backdrop-blur-md/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                      <Upload size={20} className="text-white" />
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handlePhotoUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-1">ALIAS</div>
                    {isEditingAlias ? (
                      <div className="flex items-center gap-2 mb-4">
                        <input 
                          type="text"
                          value={tempAlias}
                          onChange={(e) => setTempAlias(e.target.value.toUpperCase())}
                          className="bg-[#050508] border border-cyan-500/40 dark:border-purple-500/40 focus:border-cyan-500 p-2 text-white text-xl md:text-2xl font-black tracking-widest outline-none rounded-lg w-48"
                          autoFocus
                          maxLength={12}
                        />
                        <button onClick={handleSaveAlias} className="text-green-400 hover:text-green-300 p-2"><Check size={20} /></button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-2xl md:text-3xl font-black tracking-widest text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                          {user?.username || localStorage.getItem('username') || 'USER'}
                        </div>
                        <button onClick={handleEditAliasClick} className="text-gray-500 hover:text-cyan-400 dark:hover:text-purple-400 transition-colors">
                          <UserIcon size={16} />
                        </button>
                      </div>
                    )}
                    
                    <div className="text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-1 mt-4">SYSTEM ID</div>
                    <div className="flex items-center gap-2">
                      <div className="bg-cyan-900/20 dark:bg-purple-900/20 text-cyan-400 dark:text-purple-300 px-3 py-1.5 rounded-lg text-xs tracking-widest border border-cyan-500/30 dark:border-purple-500/30 shadow-inner">
                        {displayId}
                      </div>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(displayId);
                          showToast("SYSTEM ID COPIED");
                        }}
                        className="text-gray-500 hover:text-cyan-400 dark:hover:text-purple-400 transition-colors p-1"
                        title="Copy System ID"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-1 border border-cyan-500/40 dark:border-purple-500/40 bg-[#0a0a0e] p-4 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-1">ROLE</div>
                        <div className="text-sm font-bold text-white tracking-widest uppercase">{user?.role || 'User'}</div>
                      </div>
                      {user?.role?.toUpperCase() === 'KING' && <div className="text-yellow-500"><GlitchTitle text="👑" className="text-2xl" /></div>}
                      {user?.role?.toUpperCase() === 'ADMIN' && <div className="text-red-500"><GlitchTitle text="🛡️" className="text-2xl" /></div>}
                    </div>
                    <div className="flex-1 border border-cyan-500/40 dark:border-purple-500/40 bg-[#0a0a0e] p-4 rounded-xl flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-1">BALANCE</div>
                        <div className="text-sm font-bold text-white tracking-widest uppercase">{user?.points || 0} PTS</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-cyan-500/40 dark:border-purple-500/40 bg-[#0a0a0e] p-4 rounded-xl">
                    <div className="text-[10px] text-cyan-500 dark:text-purple-500 uppercase tracking-widest mb-1">REFERRAL COUNT</div>
                    <div className="text-3xl font-bold text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                      {user?.referrals || 0}
                    </div>
                    <div className="text-[9px] text-gray-400 mt-2 uppercase">
                      {user?.referrals >= 30 ? (user?.referrals >= 50 ? 'OPERATOR ELIGIBLE' : 'SELLER ELIGIBLE') : (30 - (user?.referrals || 0)) + ' MORE TO SELLER'}
                    </div>
                  </div>
                </div>
             </div>
        </div>

        {/* 2. Upload Box */}
        {user?.role && user.role !== 'User' && (
          <div className="z-50 border border-purple-500/80 bg-purple-900/30 p-8 rounded-xl flex flex-col items-center justify-center text-center shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <Link to="/upload-hub" className="w-full h-full flex flex-col items-center justify-center text-purple-300 hover:text-white hover:bg-purple-900/60 hover:border-purple-400 cursor-pointer transition-all">
               <UploadCloud size={48} className="mb-4 text-purple-400 animate-pulse" />
               <span className="text-xl md:text-2xl uppercase tracking-widest font-black text-white">UPLOAD SECURE DATA</span>
            </Link>
          </div>
        )}

        
        {/* Voucher Redemption */}
        <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-pink-500/40 rounded-xl p-6 shadow-sm overflow-hidden mb-8">
           <h3 className="text-pink-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4 border-b border-pink-500/40 pb-3">REDEEM VOUCHER</h3>
           <form onSubmit={handleRedeemVoucher} className="flex gap-2">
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

        {/* 3. Notification Hub */}
        <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-xl p-6 shadow-sm overflow-hidden">
           <div className="flex justify-between items-center mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3">
             <div className="flex items-center gap-2">
               <Bell size={18} className="text-cyan-500 dark:text-purple-500" />
               <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em]">NOTIFICATION HUB</h3>
             </div>
             <Link to="/notifications" className="text-[9px] uppercase tracking-widest text-purple-400 hover:text-white border border-purple-500/30 px-3 py-1 rounded-md bg-purple-900/20">VIEW ALL &rarr;</Link>
           </div>
           
           <div className="space-y-3">
              {notifications.slice(0, 3).map(n => (
                <div key={n.id} className={`p-4 border ${!n.read ? 'border-purple-500/60 bg-purple-900/10 text-white' : 'border-purple-500/20 bg-black/50 text-gray-500'} rounded-xl flex flex-col gap-2 cursor-pointer transition-all hover:border-purple-400`} onClick={() => markAsRead(n.id)}>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-purple-400">{n.title || 'SYSTEM ALERT'}</span>
                    <span className="text-[9px] font-mono opacity-60">{new Date(n.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs font-mono">{n.message}</p>
                </div>
              ))}
              {notifications.length === 0 && (
                <div className="text-center p-6 text-gray-600 text-xs uppercase tracking-widest border border-dashed border-cyan-500/40 dark:border-purple-500/40 dark:border-gray-800 rounded-xl">NO ALERTS FOUND.</div>
              )}
           </div>
        </div>

        {/* Vault & Others from previous layout below */}
        
          {/* WITHDRAWAL SYSTEM */}
          {(user?.role?.toUpperCase() === 'SELLER' || user?.role?.toUpperCase() === 'OPERATOR' || user?.role?.toUpperCase() === 'KING') && (
            <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-2xl p-6 shadow-sm mb-6 animate-in fade-in zoom-in duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full"></div>
              <h3 className="text-green-400 text-[14px] font-black uppercase tracking-[0.2em] mb-2 border-b border-green-500/30 pb-3 flex items-center gap-2">
                WITHDRAW FUNDS
              </h3>
              <div className="text-gray-400 text-xs mb-6">
                Current Exchange Rate: <span className="text-white font-bold">10 Credits = ₹1</span>
                <br/>
                Balance Available: <span className="text-green-400 font-bold">{useAuthStore.getState().credits} Credits (₹{(useAuthStore.getState().credits / 10).toFixed(2)})</span>
              </div>
              <form onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const upi = (form.elements[0] as HTMLInputElement).value;
                const amt = (form.elements[1] as HTMLInputElement).value;
                sendTelegramAlert(`💸 NEW WITHDRAWAL REQUEST:
User: ${user?.username || 'UNKNOWN'}
UPI: ${upi}
Amount: ${amt} Credits`);
                alert('Withdrawal Request Sent to Admin! They will review your UPI soon.');
              }} className="space-y-4 relative z-10">
                <div>
                  <label className="block text-[10px] text-green-500 uppercase tracking-widest mb-1">UPI ID</label>
                  <input required type="text" placeholder="yourname@upi" className="w-full bg-black/50 border border-green-500/50 focus:border-green-400 p-3 text-white text-xs outline-none rounded-lg" />
                </div>
                <div>
                  <label className="block text-[10px] text-green-500 uppercase tracking-widest mb-1">WITHDRAW AMOUNT (CREDITS)</label>
                  <input required type="number" min="100" max={useAuthStore.getState().credits} placeholder="Minimum 100 Credits" className="w-full bg-black/50 border border-green-500/50 focus:border-green-400 p-3 text-white text-xs outline-none rounded-lg" />
                </div>
                <button type="submit" disabled={useAuthStore.getState().credits < 100} className="w-full py-3 bg-green-900/20 border border-green-500/50 text-green-400 hover:bg-green-500 hover:text-black rounded-lg text-xs uppercase font-bold tracking-widest transition-all shadow-[0_0_15px_rgba(34,197,94,0.2)] disabled:opacity-50">
                  REQUEST WITHDRAWAL
                </button>
              </form>
            </div>
          )}

        
        {/* 30-DAY REWARDS CALENDAR */}
        <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-purple-500/40 rounded-xl p-6 shadow-[0_0_20px_rgba(168,85,247,0.15)] mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full"></div>
          <h3 className="text-purple-400 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-6 border-b border-purple-500/40 pb-3 flex items-center gap-2 relative z-10">
            30-DAY PROTOCOL REWARDS
          </h3>
          <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2 relative z-10">
            {Array.from({ length: 30 }).map((_, i) => {
              const day = i + 1;
              let points = 10;
              if (day >= 11 && day <= 20) points = 20;
              if (day >= 21 && day <= 25) points = 25;
              if (day >= 26 && day <= 30) points = 30;
              
              const currentStreak = loginStreak === 0 ? 1 : loginStreak; // If 0, next is 1
              
              const isClaimed = day < currentStreak;
              const isCurrent = day === currentStreak;
              const isLocked = day > currentStreak;

              return (
                <div key={day} className={`relative flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                  isClaimed ? 'bg-green-900/10 border-green-500/30' : 
                  isCurrent ? 'bg-purple-900/40 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)] scale-105 z-10' : 
                  'bg-black/40 border-gray-800 opacity-60'
                }`}>
                  <div className="text-[8px] text-gray-500 uppercase tracking-widest mb-1">DAY {day}</div>
                  <div className={`text-[10px] font-bold ${isClaimed ? 'text-green-400' : isCurrent ? 'text-white' : 'text-gray-500'}`}>
                    {points} PTS
                  </div>
                  <div className="mt-1 h-3 flex items-center justify-center">
                    {isClaimed && <span className="text-green-400 text-[10px]">✅</span>}
                    {isCurrent && <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></div>}
                    {isLocked && <span className="text-gray-600 text-[10px]">🔒</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Terminals (Vault) */}
        <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-2xl p-6 shadow-sm">
          <h3 className="text-cyan-500 dark:text-purple-500 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-5 border-b border-cyan-500/40 dark:border-purple-500/40 pb-3">ACTIVE TERMINALS (VAULT)</h3>
          {(user?.vault && user.vault.length > 0) ? (
            <div className="space-y-3">
              {user.vault.map((apiId: string) => (
                <div key={apiId} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 bg-black gap-4">
                  <div>
                    <h4 className="text-cyan-500 dark:text-purple-500 font-bold text-sm tracking-widest uppercase">{apiId.replace(/_/g, ' ')}</h4>
                    <p className="text-gray-500 text-[10px] uppercase mt-1">Status: <span className="text-green-400">ONLINE</span></p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-4 py-2 bg-[#0f0a15] border border-gray-600 rounded text-gray-300 text-[10px] font-bold uppercase transition-colors hover:bg-gray-800">VIEW DOCS</button>
                    <button className="flex-1 md:flex-none px-4 py-2 bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-[10px] font-bold uppercase transition-colors hover:bg-cyan-900/20 dark:bg-purple-900/20">COPY API KEY</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-6 text-gray-600 text-xs uppercase tracking-widest border border-dashed border-cyan-500/40 dark:border-purple-500/40 dark:border-gray-800 rounded-xl">NO ACTIVE TERMINALS. VISIT MARKETPLACE.</div>
          )}
        </div>
      </div>
    </div>
  );
};
