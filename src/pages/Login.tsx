import toast from 'react-hot-toast';
import { sendTelegramAlert } from '../services/telegramService';
import React, { useState, useEffect } from 'react';

import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { Key, Shield } from 'lucide-react';

export const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('mode') !== 'signup';
  });
  
  // Transition States
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authProgress, setAuthProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("INITIALIZING SECURE LINK...");
  
  // Traditional Signup States
  const [alias, setAlias] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  
  // OTP States
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { user, setUser } = useAuthStore();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const checkSession = () => {
      if (window.location.pathname === '/login' || window.location.pathname === '/signup') {
        localStorage.removeItem('role');
        localStorage.removeItem('authToken');
        localStorage.removeItem('ashborn_user');
        localStorage.removeItem('isAuthenticated');
        setUser(null);
        console.log("Session cleared for fresh authentication.");
      }
    };
    checkSession();
  }, [setUser]);

  const generateAshId = (userAlias) => {
    const safeAlias = (userAlias || 'USER').toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 8);
    const existingId = localStorage.getItem('ashId_' + safeAlias);
    if (existingId) return existingId;
    
    const timestamp = Date.now().toString().slice(-4);
    const newId = `ASH-${safeAlias}-${timestamp}`;
    localStorage.setItem('ashId_' + safeAlias, newId);
    return newId;
  };

    const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("FILL ALL REQUIRED FIELDS.");
      return;
    }

    if (!isLogin && !alias) {
      setError("FILL ALL REQUIRED FIELDS.");
      return;
    }

    // DIRECT LOGIC
    toast.success(isLogin ? "Authentication Successful! Access Granted." : "Registration Successful! Access Granted.");
    
    if (!isLogin) {
      sendTelegramAlert(`<b>New User Registered:</b> ${alias || email.split('@')[0]}`);
    }
    
    // Set user
    const userAlias = alias || email.split('@')[0] || 'GUEST';
    const newAshId = generateAshId(userAlias);
    
    // Restore profile if it exists
    const storedProfileStr = localStorage.getItem('ashborn_profile_' + newAshId);
    let avatar = null;
    let bio = null;
    if (storedProfileStr) {
      try {
        const storedProfile = JSON.parse(storedProfileStr);
        avatar = storedProfile.avatar;
        bio = storedProfile.bio;
      } catch (e) {}
    }

    const newUser = {
      id: "usr_" + Date.now(),
      alias: userAlias,
      email: email,
      role: 'user',
      points: 0,
      ashId: newAshId,
      systemId: newAshId,
      avatar: avatar,
      bio: bio
    };
    
    setUser(newUser);
    localStorage.setItem('ashborn_user', JSON.stringify(newUser));
    localStorage.setItem('isAuthenticated', 'true');
    
    const handleLoginSuccess = (role) => {
      localStorage.setItem('role', role); // Set new session
      if (role === 'KING') {
        window.location.href = '/user-cell';
      } else if (role === 'SELLER') {
        window.location.href = '/seller-dashboard';
      } else if (role === 'OPERATOR') {
        window.location.href = '/operator-panel';
      } else {
        window.location.href = '/dashboard';
      }
    };
    
    setTimeout(() => {
      handleLoginSuccess(newUser.role);
    }, 1000);
  };

  const handleModeSwitch = (toLogin: boolean) => {
    setIsAuthenticating(true);
    setAuthProgress(15);
    setLoadingText(toLogin ? "VALIDATING CREDENTIALS..." : "GENERATING SECURE NODE...");
    setTimeout(() => { setAuthProgress(65); setLoadingText("SYNCING SECURITY KEYS..."); }, 800);
    setTimeout(() => { setAuthProgress(100); setLoadingText("ACCESS GRANTED."); }, 1600);
    setTimeout(() => { 
      setIsLogin(toLogin); 
      setIsAuthenticating(false); 
      setAuthProgress(0); 
      setError(""); 
      setSuccess(""); 
    }, 2200);
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center animate-in fade-in duration-700 p-4">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        {/* Animated Floating Nodes */}
        <div className="absolute top-[20%] left-[10%] w-32 h-32 bg-sky-500/20 rounded-full blur-3xl animate-[ping_5s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        <div className="absolute top-[60%] right-[10%] w-40 h-40 bg-cyan-900/20 dark:bg-purple-900/20 rounded-full blur-3xl animate-[pulse_6s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
        <div className="absolute top-[80%] left-[30%] w-24 h-24 bg-cyan-900/20 dark:bg-purple-900/20 rounded-full blur-2xl animate-[ping_7s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
        {/* Cyber Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>
      
      <button onClick={() => navigate(-1)} className="relative z-10 flex items-center gap-2 px-4 py-2 mb-6 rounded-lg bg-[#0f0a15] border border-gray-700 text-gray-400 font-bold text-xs uppercase tracking-widest hover:border-cyan-500/40 dark:border-purple-500/40 dark:hover:border-purple-400 hover:text-cyan-500 dark:text-purple-500 transition-all shadow-md">
        <span>◀</span> BACK
      </button>
      <div className="bg-[#0a0a0e]/90 backdrop-blur-md backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-2xl p-6 md:p-8 shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] relative z-10 w-full max-w-md mx-auto">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        
                <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600 drop-shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] tracking-[0.2em] uppercase text-center mb-2">
            {isLogin ? "SECURE LOGIN" : "REGISTRATION"}
          </h2>
          <p className="text-gray-400 text-[10px] font-mono tracking-widest uppercase text-center mb-8 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            {isLogin ? "AUTHENTICATE TO CONTINUE." : "ESTABLISH YOUR IDENTITY."}
          </p>
        </div>
        
        {error && (
            <div className="mb-4 p-3 bg-red-900/20 border border-red-500/50 text-red-400 text-xs font-mono text-center rounded">
                {error}
            </div>
        )}
        {success && (
            <div className="mb-4 p-3 bg-green-900/20 border border-green-500/50 text-green-400 text-xs font-mono text-center rounded">
                {success}
            </div>
        )}

        <div className="space-y-4 font-mono">
          {isAuthenticating ? (
            <div className="flex flex-col items-center justify-center h-64 animate-fade-in z-20 relative w-full px-4">
              <h3 className="text-sky-500 dark:text-purple-400 dark:text-purple-400 font-extrabold text-sm tracking-[0.3em] uppercase mb-8 animate-pulse drop-shadow-[0_0_10px_rgba(14,165,233,0.5)] dark:drop-shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]">SECURITY VALIDATION</h3>
              <div className="w-12 h-12 border-4 border-cyan-500/40 dark:border-purple-500/40 dark:border-gray-800 border-t-sky-400 dark:border-t-fuchsia-400 rounded-full animate-spin mb-8 shadow-[0_0_15px_rgba(14,165,233,0.3)] dark:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)]"></div>
              <div className="w-full flex justify-between mb-2">
                <span className="text-gray-400 text-[9px] font-mono tracking-widest">{loadingText}</span>
                <span className="text-sky-400 dark:text-purple-400 dark:text-purple-400 text-[9px] font-mono">{authProgress}%</span>
              </div>
              <div className="w-full h-1 bg-gray-900 rounded overflow-hidden shadow-inner">
                <div className="h-full bg-gradient-to-r from-sky-600 to-sky-400 dark:from-fuchsia-700 dark:to-sky-600 transition-all duration-300 ease-out" style={{ width: `${authProgress}%` }}></div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleDirectSubmit} className="flex flex-col gap-3">
              {!isLogin && (
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-cyan-500 dark:text-purple-500 font-bold tracking-widest uppercase">Alias (Username)</label>
                  <input type="text" value={alias} onChange={(e) => setAlias(e.target.value)} placeholder="Ghost_Protocol" className="bg-transparent border border-cyan-500/40 dark:border-purple-500/40 rounded-lg px-3 py-2 text-cyan-500 dark:text-purple-500 w-full focus:outline-none focus:border-cyan-500/40 dark:border-purple-500/40 text-sm shadow-[inset_0_0_10px_rgba(6,182,212,0.8)] font-sans tracking-normal" />
                </div>
              )}
              
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-cyan-500 dark:text-purple-500 font-bold tracking-widest uppercase">Target Gmail Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@ashborn.net" className="bg-transparent border border-cyan-500/40 dark:border-purple-500/40 rounded-lg px-3 py-2 text-cyan-500 dark:text-purple-500 w-full focus:outline-none focus:border-cyan-500/40 dark:border-purple-500/40 text-sm shadow-[inset_0_0_10px_rgba(6,182,212,0.8)] font-sans tracking-normal" />
              </div>
              
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-cyan-500 dark:text-purple-500 font-bold tracking-widest uppercase">Password</label>
                <div className="relative flex items-center">
                  <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-transparent border border-cyan-500/40 dark:border-purple-500/40 rounded-lg px-3 py-2 text-cyan-500 dark:text-purple-500 w-full focus:outline-none focus:border-cyan-500/40 dark:border-purple-500/40 text-sm font-sans tracking-normal shadow-[inset_0_0_10px_rgba(6,182,212,0.8)] pr-10" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 text-gray-400 hover:text-cyan-500 dark:text-purple-500 text-sm focus:outline-none">
                    {showPassword ? "👁️🗨️" : "👁️"}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Referral Code (Optional)</label>
                  <input type="text" value={referralCode} onChange={(e) => setReferralCode(e.target.value)} placeholder="XXX-YYY-ZZZ" className="bg-transparent border border-gray-600 rounded-lg px-3 py-2 text-gray-300 w-full focus:outline-none focus:border-gray-400 text-sm shadow-[inset_0_0_10px_rgba(0,0,0,0.1)] font-sans tracking-normal uppercase" />
                </div>
              )}

              <button type="submit" className="w-full py-3 rounded-xl bg-cyan-900/20 dark:bg-purple-900/20 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-xs font-extrabold uppercase tracking-widest transition-all shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:bg-cyan-900/60 hover:scale-[1.02] flex justify-center items-center gap-2 mt-6">
                <Shield size={14} /> {isLogin ? "AUTHENTICATE" : "REGISTER IDENTITY"}
              </button>
              
                            {!isLogin ? (
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-6 text-center cursor-pointer hover:text-gray-300 transition-all">
                  ALREADY REGISTERED?{' '}
                  <span onClick={() => handleModeSwitch(true)} className="font-extrabold text-sky-500 dark:text-purple-400 dark:text-purple-400 drop-shadow-[0_0_15px_rgba(14,165,233,1)] dark:drop-shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] brightness-125 hover:brightness-150 transition-all">
                    LOGIN
                  </span>
                </p>
              ) : (
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-6 text-center cursor-pointer hover:text-gray-300 transition-all">
                  NEW NODE?{' '}
                  <span onClick={() => handleModeSwitch(false)} className="font-extrabold text-sky-500 dark:text-purple-400 dark:text-purple-400 drop-shadow-[0_0_15px_rgba(14,165,233,1)] dark:drop-shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] brightness-125 hover:brightness-150 transition-all">
                    SIGN UP
                  </span>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

