import { useStore } from './store';
import { PublicProfile } from './pages/PublicProfile';
import { Services } from './pages/Services';
import { BuyCredits } from './pages/BuyCredits';
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';
import React from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Marketplace } from './pages/Marketplace';
import { Files } from './pages/Files';
import { Search } from './pages/Search';
import { Challenges } from './pages/Challenges';
import { Login } from './pages/Login';
import { SecurityValidation } from './pages/SecurityValidation';
import { Profile } from './pages/Profile';
import { UploadManager } from './pages/UploadManager';
import { AdminLogin } from './pages/AdminLogin';
import { Admin } from './pages/Admin';
import { PointGenerator } from './pages/PointGenerator';

import { Leaderboard } from './pages/Leaderboard';
import { Free } from './pages/Free';
import { Courses } from './pages/Courses';
import { Paid } from './pages/Paid';
import { Support } from './pages/Support';
import { Contact } from './pages/Contact';
import { Messages } from './pages/Messages';
import { Notifications } from './pages/Notifications';
import { Cart } from './pages/Cart';
import { Broadcasts } from './pages/Broadcasts';
import { Terms } from './pages/Terms';
import { LuckyDrawModal } from './components/LuckyDrawModal';
import { useState } from 'react';


const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem('role') !== null;
  
  if (isAuthenticated && window.location.pathname === '/login') {
    localStorage.removeItem('role'); 
    localStorage.removeItem('authToken');
  }
  
  return <>{children}</>;
};

export default function App() {
  const theme = useStore((state) => state.theme);
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const { logout, user } = useAuthStore();

  const [showLuckyDraw, setShowLuckyDraw] = useState(false);
  
  useEffect(() => {
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const lastDraw = localStorage.getItem('luckyDrawCompleted');
      
      if (lastDraw !== today) {
        const timer = setTimeout(() => {
          setShowLuckyDraw(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [user]);

  const handleCloseLuckyDraw = () => {
    setShowLuckyDraw(false);
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('luckyDrawCompleted', today);
  };



  useEffect(() => {
    const handleInteraction = (e: MouseEvent | TouchEvent) => {
      let target = e.target as HTMLElement;
      // Find nearest interactive-box
      while (target && target !== document.body) {
        if (target.classList && (target.classList.contains('interactive-box') || target.tagName === 'BUTTON' || target.tagName === 'A')) {
          target.classList.add('pulse');
          setTimeout(() => {
            if (target) target.classList.remove('pulse');
          }, 2000);
          break;
        }
        target = target.parentElement as HTMLElement;
      }
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction, { passive: true });

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  useEffect(() => {
    // Auto-logout at 5:00 AM server time (UTC)
    const checkLogoutTime = () => {
      const now = new Date();
      // Force logout if we hit 5:00 AM UTC exactly (or within a minute)
      if (now.getUTCHours() === 5 && now.getUTCMinutes() === 0 && user) {
        logout();
      }
    };
    
    // Check every minute
    const interval = setInterval(checkLogoutTime, 60000);
    return () => clearInterval(interval);
  }, [logout, user]);

  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      {showLuckyDraw && <LuckyDrawModal onClose={handleCloseLuckyDraw} />}
      <ProtectedRoute>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="auth/validate" element={<SecurityValidation />} />
          <Route path="marketplace" element={<Marketplace />} />
          <Route path="files" element={<Files />} />
          <Route path="search" element={<Search />} />
          <Route path="challenges" element={<Challenges />} />
          <Route path="profile" element={<Profile />} />
          <Route path="dashboard" element={<Profile />} />
          <Route path="seller-dashboard" element={<div className="min-h-screen pt-32 px-8 text-center text-gray-400 font-mono">SELLER DASHBOARD OFFLINE</div>} />
          <Route path="operator-panel" element={<div className="min-h-screen pt-32 px-8 text-center text-gray-400 font-mono">OPERATOR PANEL OFFLINE</div>} />
          <Route path="profile/upload" element={<UploadManager />} />
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="king-desk" element={<Admin />} />
          <Route path="user-cell" element={<Admin />} />
          <Route path="point-generator" element={<PointGenerator />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="free" element={<Free />} />
          <Route path="paid" element={<Paid />} />
          <Route path="courses" element={<Courses />} />
          <Route path="support" element={<Support />} />
          <Route path="contact" element={<Contact />} />
          <Route path="messages" element={<Messages />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="cart" element={<Cart />} />
          <Route path="broadcasts" element={<Broadcasts />} />
          <Route path="buy-credits" element={<BuyCredits />} />
          <Route path="services" element={<Services />} />
          <Route path="user/:userId" element={<PublicProfile />} />
          {/* We will add the other 25 routes progressively */}
          <Route path="terms" element={<Terms />} />
          <Route path="vault" element={<div className="min-h-screen pt-32 px-8 text-center text-gray-400 font-mono">SYSTEM NOTICE: VAULT MODULE OFFLINE</div>} />
          <Route path="uploads" element={<div className="min-h-screen pt-32 px-8 text-center text-gray-400 font-mono">SYSTEM NOTICE: UPLOAD CENTER OFFLINE</div>} />
          <Route path="*" element={<div className="p-4 text-red-500 flex items-center justify-center min-h-[50vh]"><span className="">ERROR 404: ROUTE NOT FOUND.</span></div>} />
        </Route>
      </Routes>
      </ProtectedRoute>
    </BrowserRouter>
  );
}

