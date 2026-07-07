import { DynamicBackground } from './DynamicBackground';
import { P2PChatDrawer } from './P2PChatDrawer';
import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { NetworkCore } from './NetworkCore';
import { SlideMenu } from './SlideMenu';
import { Chatbot } from './Chatbot';
import { CommandPalette } from './CommandPalette';
import { Footer } from './Footer';
import { BackButton } from './BackButton';
import { useStore } from '../store';
import { useAuthStore } from '../store/authStore';

export const Layout: React.FC = () => {
  const { theme } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [showAutoLogoutModal, setShowAutoLogoutModal] = useState(false);
  const [showSecurityToast, setShowSecurityToast] = useState(false);

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [theme]);


  // Global DB Sync
  useEffect(() => {
    const handleDbUpdate = (e: any) => {
      const { table, id, updates } = e.detail;
      if (table === 'users' && user && (user.id === id || user.ashId === id)) {
        useAuthStore.getState().updateUserProfile(updates);
        if (updates.credits !== undefined) {
           useAuthStore.getState().setGlobalField('credits', updates.credits);
        }
        if (updates.role !== undefined) {
           useAuthStore.getState().setGlobalField('role', updates.role);
        }
      }
    };
    window.addEventListener('db-updated', handleDbUpdate);
    return () => window.removeEventListener('db-updated', handleDbUpdate);
  }, [user]);

  // Session Validation & Auto-Logout
  useEffect(() => {
    const checkSession = () => {
      const now = new Date();
      if (now.getHours() === 5 && now.getMinutes() === 0) {
        const hasLoggedOut = localStorage.getItem('auto_logout_done');
        if (!hasLoggedOut && (user || localStorage.getItem('isAuthenticated') === 'true')) {
          localStorage.setItem('auto_logout_done', now.getDate().toString());
          setShowAutoLogoutModal(true);
        }
      } else {
        localStorage.removeItem('auto_logout_done');
      }

      // Global session validation
      if (user && user.sessionToken) {
        const localToken = localStorage.getItem('sessionToken');
        if (localToken && localToken !== user.sessionToken) {
           handleSessionMismatch();
        }
      }
    };

    const interval = setInterval(checkSession, 2000);
    checkSession();

    return () => clearInterval(interval);
  }, [location, user]);

  const handleSessionMismatch = () => {
    if (showSecurityToast) return;
    setShowSecurityToast(true);
    localStorage.clear();
    sessionStorage.clear();
    setTimeout(() => {
      window.location.replace('/');
    }, 3000);
  };

  const handleAutoLogoutContinue = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.replace('/');
  };

  return (
    <div className="min-h-screen bg-transparent text-gray-100 transition-colors duration-300 flex flex-col w-full overflow-x-hidden font-mono selection:bg-gradient-to-r selection:from-purple-500 selection:to-fuchsia-400">
      <DynamicBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
      <Navbar />
      <SlideMenu />
      
      <main className={`flex-1 flex flex-col w-full overflow-x-hidden relative z-10 max-w-7xl mx-auto p-4 lg:p-8`}>
        {location.pathname !== '/' && location.pathname !== '/login' && location.pathname !== '/admin/login' && location.pathname !== '/profile' && location.pathname !== '/dashboard' && <BackButton />}
        <Outlet />
      </main>

      <Footer />
      <CommandPalette />
      <Chatbot />
      <P2PChatDrawer />

      {/* Auto-Logout Modal */}
      {showAutoLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0e]/90 backdrop-blur-md/80 backdrop-blur-md p-6 border border-cyan-500/40 dark:border-purple-500/40 interactive-box">
          <div className="w-full max-w-md bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box rounded-xl p-6 relative overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.1)] animate-in fade-in zoom-in duration-500">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
            <h2 className="text-red-500 text-xl md:text-2xl font-bold tracking-widest mb-4 drop-shadow-[0_0_15px_rgba(0,0,0,0.1)]">SECURITY PROTOCOL: SESSION EXPIRED</h2>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-8">
              The system security protocol has forced a refresh. All active sessions are terminated at 5:00 AM to ensure network integrity.
            </p>
            <button 
              onClick={handleAutoLogoutContinue}
              className="w-full py-4 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 hover:bg-cyan-900/20 dark:bg-purple-900/20 hover:text-white transition-all ease-out duration-1000 tracking-widest uppercase font-bold rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.1)]"
            >
              CONTINUE
            </button>
          </div>
        </div>
      )}

      {/* Security Toast */}
      {showSecurityToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-red-950/90 border border-red-500 text-red-500 px-6 py-4 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.1)] animate-in slide-in-from-top fade-in duration-300">
          <div className="flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <span className="text-xs font-bold tracking-widest uppercase">SECURITY ALERT: Session expired. Your account was accessed from another location.</span>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
