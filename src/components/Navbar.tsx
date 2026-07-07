import { useAuthStore } from '../store/authStore';
import { useCategoryStore } from '../store/categoryStore';
import { useNotificationStore } from '../store/notificationStore';
import { UploadModal } from './UploadModal';
import { Check, Trash } from 'lucide-react';
import React, { useRef, useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Bell, ShoppingCart, Menu, Upload, Search } from 'lucide-react';
import { useStore } from '../store';
import { AudioManager } from '../lib/audio';
import { supabase } from '../lib/supabase';

const NavCategories = ({ user }: { user: any }) => {
  const [selectedCat, setSelectedCat] = React.useState<string | null>(null);
  const navigate = useNavigate();
  const { categories } = useCategoryStore();

  return (
    <div className="relative w-full flex overflow-x-auto gap-4 px-4 py-2 scrollbar-hide bg-transparent border-none pointer-events-auto mb-8">
      {selectedCat ? (
        <div className="w-full flex flex-col items-center bg-transparent">
          {/* HEADER ROW */}
          <div className="flex items-center justify-between w-full mb-4 relative">
            {/* LEFT SIDE: CLOSE BUTTON */}
            <button onClick={() => setSelectedCat(null)} className="bg-transparent border border-white/20 text-white rounded-lg px-6 py-2 hover:bg-white/10 transition-all z-10">
              CLOSE
            </button>
            
            {/* CENTER: CATEGORY TITLE */}
            <h2 className="absolute left-1/2 -translate-x-1/2 text-xl font-bold text-purple-400 tracking-[0.3em] uppercase drop-shadow-[0_0_10px_rgba(168,85,247,0.5)] whitespace-nowrap">
              {selectedCat}
            </h2>
            
            {/* RIGHT SIDE: PLACEHOLDER */}
            <div className="w-[70px] invisible"></div>
          </div>

          {/* FILTER ROW */}
          <div className="flex gap-4 items-center justify-center">
            <Link to={`/marketplace?category=${selectedCat}&type=free`} className="bg-transparent border border-white/20 text-white rounded-lg px-6 py-2 hover:bg-white/10 transition-all">
              FREE
            </Link>
            <Link to={`/marketplace?category=${selectedCat}&type=paid`} className="bg-transparent border border-white/20 text-white rounded-lg px-6 py-2 hover:bg-white/10 transition-all">
              PAID
            </Link>
          </div>
        </div>
      ) : (
        <>
          {categories.map((cat, idx) => (
            <React.Fragment key={cat.name}>
              <div 
                onClick={() => setSelectedCat(cat.name)}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-6 py-3 cursor-pointer hover:bg-white/10 transition-all flex-shrink-0 whitespace-nowrap"
              >
                 <span className={`text-[13px] font-black tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r ${cat.color} whitespace-nowrap`}>
                    {cat.name}
                 </span>
              </div>
            </React.Fragment>
          ))}
          {(user?.role?.toLowerCase() === 'king' || user?.role?.toLowerCase() === 'admin') && (
            <>
              <div className="bg-white/5 backdrop-blur-md border border-yellow-500/50 rounded-xl px-6 py-3 cursor-pointer hover:bg-white/10 transition-all flex-shrink-0 whitespace-nowrap relative group">
                 <span className="text-[11px] font-black tracking-[0.2em] uppercase text-yellow-500 mb-1 whitespace-nowrap">👑 ADMIN</span>
                 <div className="flex gap-2 w-full justify-center opacity-0 group-hover:opacity-100 absolute bottom-[-10px] left-0 transition-all bg-[#050508] p-1 rounded-md border border-yellow-500/50 shadow-xl z-50">
                   <Link to="/king-desk" className="text-[9px] font-bold tracking-widest text-yellow-600 hover:text-yellow-400 border border-yellow-700/50 hover:border-yellow-500/50 bg-black/40 hover:bg-yellow-900/30 rounded px-3 py-1.5 transition-all">
                     MINT
                   </Link>
                   <Link to="/point-generator" className="text-[9px] font-bold tracking-widest text-green-600 hover:text-green-400 border border-green-700/50 hover:border-green-500/50 bg-black/40 hover:bg-green-900/30 rounded px-3 py-1.5 transition-all">
                     POINTS
                   </Link>
                 </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/admin/login' || location.pathname === '/auth/validate';
  const { toggleMenu, soundEnabled, isUploading, setIsUploading } = useStore();
  const [secretClicks, setSecretClicks] = useState(0);
  const { user } = useAuthStore();
  const isLoggedIn = !!user || localStorage.getItem('isAuthenticated') === 'true';
  const { notifications, markAsRead, markAllAsRead, setNotifications } = useNotificationStore();
  const [showNotif, setShowNotif] = useState(false);
  
  useEffect(() => {
    // 1. DATA FETCHING
    const fetchNotifications = async () => {
      try {
        let stored = localStorage.getItem('ashborn_notifications');
        let parsed = stored ? JSON.parse(stored) : null;
        
        // 2. MOCK DATA FALLBACK
        if (!parsed || parsed.length === 0) {
          parsed = [
            { id: '1', title: 'SYSTEM ALERT', message: 'Enforcement Engine Active.', timestamp: new Date().toISOString(), read: false },
            { id: '2', title: 'ACCESS GRANTED', message: 'Identity synced.', timestamp: new Date().toISOString(), read: false },
            { id: '3', title: 'SECURITY', message: 'Database connection stable.', timestamp: new Date().toISOString(), read: false }
          ];
          localStorage.setItem('ashborn_notifications', JSON.stringify(parsed));
        }
        setNotifications(parsed);
      } catch (e) {
        console.error("DB Fetch Failed", e);
      }
    };
    fetchNotifications();
  }, [setNotifications]);

  
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogoClick = () => {
    setSecretClicks(prev => prev + 1);
  };

  useEffect(() => {
    if (secretClicks === 4) {
      navigate('/admin/login');
      setSecretClicks(0);
    }
    const timer = setTimeout(() => setSecretClicks(0), 1500);
    return () => clearTimeout(timer);
  }, [secretClicks, navigate]);

  const handleAuthStart = (mode: string) => {
    localStorage.removeItem('role');
    localStorage.removeItem('authToken');
    localStorage.removeItem('ashborn_user');
    localStorage.removeItem('isAuthenticated');
    handleActionClick();
    navigate('/auth/validate', { state: { mode } });
  };

  const handleActionClick = () => {
    if (soundEnabled) AudioManager.playSound('click');
  };

  return (
    <nav className="relative w-full z-30 flex flex-col transition-colors duration-300 pointer-events-none">
      {/* Top Row */}
      <div className="w-full h-[60px] px-4 md:px-6 flex items-center justify-between bg-[#050508] border-b border-white/10 pointer-events-auto">
        {/* Left */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div onClick={handleLogoClick} className="cursor-pointer w-12 h-12 rounded-xl overflow-hidden border-[1.5px] border-cyan-400 dark:border-purple-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] dark:shadow-[0_0_15px_rgba(168,85,247,0.6)] hover:scale-105 transition-all flex items-center justify-center shrink-0">
              <img src="https://i.ibb.co/Qvpv85Mx/1000320175.png" alt="Ashborn Moder" className="w-full h-full object-cover scale-[1.15]" />
            </div>
            <Link to="/" className="text-xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400 hover:from-cyan-400 hover:to-sky-600 dark:hover:from-purple-400 dark:hover:to-purple-600 transition-all">
              ASHBORN
            </Link>
          </div>
          
          <Link to="/" className="hidden md:flex items-center gap-2 text-cyan-400 dark:text-purple-400 font-bold text-xs tracking-[0.2em] uppercase hover:text-white transition-colors border border-cyan-500/30 dark:border-purple-500/30 px-3 py-1.5 rounded-lg bg-cyan-900/10 dark:bg-purple-900/10">
            HOME
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              className="relative text-gray-300 hover:text-white transition-colors"
              onClick={(e) => { e.stopPropagation(); setShowNotif(!showNotif); handleActionClick(); }}
            >
              <Bell size={20} />
              {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-cyan-400 to-sky-500 dark:from-purple-400 dark:to-purple-600 rounded-xl animate-ping opacity-75"></span>}
              {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-cyan-400 to-sky-500 dark:from-purple-400 dark:to-purple-600 rounded-xl"></span>}
            </button>
            
            {showNotif && (
              <div className="fixed inset-0 z-[100] w-screen h-screen bg-[#050508] overflow-y-auto flex flex-col font-mono pointer-events-auto">
                <div className="flex justify-between items-center p-6 border-b border-purple-500/20">
                  <button onClick={() => setShowNotif(false)} className="flex items-center gap-2 text-purple-400 hover:text-cyan-400 transition-colors uppercase tracking-[0.2em] font-bold text-[10px]">
                    <ChevronLeft size={16} /> BACK / CLOSE
                  </button>
                  <span className="text-cyan-500 dark:text-purple-500 font-bold tracking-[0.3em] uppercase text-sm drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">Global Notification Hub</span>
                  <button onClick={markAllAsRead} className="text-gray-500 hover:text-white transition-colors text-[10px] uppercase border border-purple-500/20 px-3 py-1 rounded-md">
                    Mark All Read
                  </button>
                </div>
                
                <div className="flex-1 p-6 md:p-12 max-w-4xl mx-auto w-full flex flex-col gap-4">
                  {notifications.length === 0 ? (
                    <div className="text-purple-500/50 text-xl md:text-2xl font-black text-center mt-20 tracking-[0.4em] uppercase">SYSTEM CLEAR: NO NEW ALERTS</div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`notification-card p-6 border border-purple-500/50 rounded-xl ${n.read ? 'bg-black/50 text-gray-500' : 'bg-[#0a0a0e]/90 backdrop-blur-md text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]'} flex flex-col gap-3 cursor-pointer hover:bg-purple-900/20 hover:border-purple-400 transition-all`} onClick={() => markAsRead(n.id)}>
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-purple-400">{n.title || 'SYSTEM ALERT'}</span>
                          <span className="text-[9px] text-gray-600">{new Date(n.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="leading-relaxed text-sm">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <Link 
            to="/cart" 
            className="text-gray-300 hover:text-white transition-colors"
            onClick={handleActionClick}
          >
            <ShoppingCart size={20} />
          </Link>

          {isLoggedIn ? (
            <button 
              onClick={() => {
                handleActionClick();
                toggleMenu();
              }} 
              className="text-gray-300 hover:text-white ml-2 border border-cyan-500/40 dark:border-purple-500/40 p-2 rounded-xl bg-[#0a0a0e] hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 transition-all ease-out cursor-pointer"
            >
              <Menu size={20} />
            </button>
          ) : !isAuthPage && (
            <div className="flex items-center gap-4">
              <button onClick={() => handleAuthStart('login')} className="text-cyan-500 dark:text-purple-500 font-bold text-xs tracking-wider hover:text-white transition-all uppercase">
                Login
              </button>
              <button onClick={() => handleAuthStart('signup')} className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-600 dark:from-purple-500 dark:to-purple-700 text-white font-bold text-xs tracking-wider uppercase border border-cyan-500/40 dark:border-purple-500/40 transition-all hover:scale-105">
                ✦ Sign Up
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MASTER NAVIGATION BAR */}
      {!isUploading && location.pathname !== '/profile/upload' && <NavCategories user={user} />}

      {isUploading && <div className="pointer-events-auto"><UploadModal onClose={() => setIsUploading(false)} /></div>}
    </nav>
  );
};
