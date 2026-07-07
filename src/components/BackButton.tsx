import { useAuthStore } from '../store/authStore';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { AudioManager } from '../lib/audio';
import { useStore } from '../store';

export const BackButton: React.FC = () => {
  const navigate = useNavigate();
  const { soundEnabled } = useStore();

  const { user } = useAuthStore();
  const handleBack = () => {
    if (soundEnabled) AudioManager.playSound('click');
    const isAuth = !!user || localStorage.getItem('isAuthenticated') === 'true';
    if (isAuth) {
      navigate('/dashboard');
    } else {
      navigate(-1);
    }
  };

  const handleHover = () => {
    if (soundEnabled) AudioManager.playSound('hover');
  };

  return (
    <button 
      onClick={handleBack}
      onMouseEnter={handleHover}
      className="text-sm text-gray-400 hover:text-cyan-500 dark:text-purple-500 transition-colors flex items-center gap-2 mb-6 cursor-pointer w-fit mt-4"
    >
      <ChevronLeft size={16} /> BACK
    </button>
  );
};
