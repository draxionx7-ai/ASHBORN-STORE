import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { useAuthStore } from '../store/authStore';
import { AudioManager } from '../lib/audio';
import { supabase } from '../lib/supabase';
import { 
  Search, ShoppingCart, Folder, Trophy, Target, Radio, 
  LifeBuoy, Phone, User, LayoutDashboard, MessageSquare, 
  Crown, Settings, LogOut, Moon
, Sun } from 'lucide-react';

export const SlideMenu: React.FC = () => {
  const { setUser } = useAuthStore();
  const { isMenuOpen, toggleMenu, soundEnabled, musicEnabled, theme, setSoundEnabled, setMusicEnabled, setTheme } = useStore();
  const navigate = useNavigate();

  const handleSoundHover = () => {
    if (soundEnabled) AudioManager.playSound('hover');
  };

  const handleLinkClick = () => {
    if (soundEnabled) AudioManager.playSound('click');
    toggleMenu();
  };

  const handleLogOut = () => {
    localStorage.clear();
    sessionStorage.clear();
    setUser(null);
    window.location.replace('/');
  };

  if (!isMenuOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-[#0a0a0e]/90 backdrop-blur-md/60 z-40" 
        onClick={toggleMenu}
      />
      <div className="fixed top-1/2 -translate-y-1/2 right-4 h-fit max-h-[75vh] w-64 bg-[#0a0a0e]/90 backdrop-blur-md/85 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 shadow-2xl shadow-cyan-900/20 rounded-xl z-50 flex flex-col p-3">
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          
          {/* Group 1: Core Nav */}
          <div className="flex flex-col gap-6 bg-[#151520]/60 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 mb-3 overflow-hidden relative border-l-2 border-l-cyan-500 bg-gradient-to-r from-cyan-400/10 via-transparent to-transparent">
            <MenuLink to="/" icon={<LayoutDashboard size={16}/>} text="HOME" className="text-cyan-400 font-bold" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/search" icon={<Search size={16}/>} text="Search" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/marketplace" icon={<ShoppingCart size={16}/>} text="Marketplace" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/courses" icon={<Folder size={16}/>} text="Courses" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/files" icon={<Folder size={16}/>} text="Vault" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/leaderboard" icon={<Trophy size={16}/>} text="Hall of Fame" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/challenges" icon={<Target size={16}/>} text="Challenges" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/broadcasts" icon={<Radio size={16}/>} text="Broadcasts" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/support" icon={<LifeBuoy size={16}/>} text="Support" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/contact" icon={<Phone size={16}/>} text="Contact Us" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
          </div>
          
          {/* Group 2: User Cell */}
          <div className="flex flex-col gap-6 bg-[#151520]/60 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 mb-3 overflow-hidden relative border-l-2 border-l-cyan-500 bg-gradient-to-r from-cyan-400/10 via-transparent to-transparent">
            <MenuLink to="/profile" icon={<User size={16}/>} text="Profile" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/" icon={<LayoutDashboard size={16}/>} text="Network Core" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
            <MenuLink to="/messages" icon={<MessageSquare size={16}/>} text="Messages" badge="3" onClick={handleLinkClick} onMouseEnter={handleSoundHover} />
          </div>
          
          {/* Group 3: Config */}
          <div className="flex flex-col gap-6 bg-[#151520]/60 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 mb-3 overflow-hidden relative border-l-2 border-l-cyan-500 bg-gradient-to-r from-cyan-400/10 via-transparent to-transparent">
            <div className="px-3 py-2 flex items-center justify-between text-gray-300 hover:text-cyan-500 dark:text-purple-500 transition-colors cursor-pointer hover:bg-[#0a0a0e]/90 backdrop-blur-md/5 hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 rounded-xl" onMouseEnter={handleSoundHover} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              <div className="flex items-center gap-3 text-[13px]">
                {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />} Theme
              </div>
              <div className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md px-2 py-0.5 text-[10px] text-gray-400 uppercase rounded-xl">
                {theme}
              </div>
            </div>
            
            <div className="px-3 py-2 flex items-center justify-between text-gray-300 hover:text-cyan-500 dark:text-purple-500 transition-colors cursor-pointer hover:bg-[#0a0a0e]/90 backdrop-blur-md/5 hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 rounded-xl" onMouseEnter={handleSoundHover} onClick={() => {
              setSoundEnabled(!soundEnabled);
              if (!soundEnabled) AudioManager.playSound('click');
            }}>
              <div className="flex items-center gap-3 text-[13px]">
                <span className="text-base leading-none w-4 text-center">{soundEnabled ? '🔊' : '🔇'}</span> Sound
              </div>
              <div className="flex items-center justify-center">
                <span className={`text-[9px] px-1.5 py-0.5 rounded-xl font-bold ${soundEnabled ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'}`}>{soundEnabled ? 'ON' : 'OFF'}</span>
              </div>
            </div>
            
            <div className="px-3 py-2 flex items-center justify-between text-gray-300 hover:text-cyan-500 dark:text-purple-500 transition-colors cursor-pointer hover:bg-[#0a0a0e]/90 backdrop-blur-md/5 hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 rounded-xl" onMouseEnter={handleSoundHover} onClick={() => {
              setMusicEnabled(!musicEnabled);
              if (soundEnabled) AudioManager.playSound('click');
            }}>
              <div className="flex items-center gap-3 text-[13px]">
                <span className="text-base leading-none w-4 text-center">🎵</span> Music
              </div>
              <div className="flex items-center justify-center">
                <span className={`text-[9px] px-1.5 py-0.5 rounded-xl font-bold ${musicEnabled ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'}`}>{musicEnabled ? 'ON' : 'OFF'}</span>
              </div>
            </div>
          </div>
          
          {/* Group 4: Auth */}
          <div className="flex flex-col gap-6 bg-[#151520]/60 rounded-xl border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] p-6 overflow-hidden relative border-l-2 border-l-cyan-500 bg-gradient-to-r from-cyan-400/10 via-transparent to-transparent">
            <button 
              onClick={handleLogOut}
              onMouseEnter={handleSoundHover}
              className="px-3 py-2 flex w-full items-center gap-3 text-[13px] text-red-500 hover:text-white transition-colors hover:bg-[#0a0a0e]/90 backdrop-blur-md/5 hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 rounded-xl"
            >
              <LogOut size={16} /> LOG OUT
            </button>
          </div>
          
        </div>
      </div>
    </>
  );
};

const MenuLink = ({ to, icon, text, badge, className = "text-gray-300 hover:text-white", onClick, onMouseEnter }: { to: string, icon: React.ReactNode, text: string, badge?: string, className?: string, onClick: () => void, onMouseEnter: () => void }) => (
  <Link 
    to={to} 
    className={`px-3 py-2 flex items-center justify-between text-[13px] hover:bg-[#0a0a0e]/90 backdrop-blur-md/5 hover:bg-cyan-900/20 dark:hover:bg-purple-900/20 rounded-xl cursor-pointer transition-all ease-out duration-1000 hover:border-cyan-500/40 dark:border-purple-500/40 active:border-cyan-500/40 dark:border-purple-500/40 active:shadow-[0_0_20px_rgba(168,85,247,0.5),inset_0_0_10px_rgba(168,85,247,0.2)] ${className}`}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
  >
    <div className="flex items-center gap-3">
      {icon}
      {text}
    </div>
    {badge && <span className="text-[10px] bg-gradient-to-r from-[var(--primary-color)] to-blue-500 hover:from-[var(--primary-color)] hover:to-blue-400 text-white px-1.5 py-0.5 rounded-xl leading-none">{badge}</span>}
  </Link>
);
