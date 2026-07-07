import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AudioManager } from '../lib/audio';

interface AppState {
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  musicEnabled: boolean;
  language: 'EN' | 'HI' | 'BN';
  isMenuOpen: boolean;
  isUploading: boolean;
  
  setTheme: (theme: AppState['theme']) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setMusicEnabled: (enabled: boolean) => void;
  setLanguage: (lang: AppState['language']) => void;
  setIsMenuOpen: (isOpen: boolean) => void;
  toggleMenu: () => void;
  setIsUploading: (isUploading: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      soundEnabled: false,
      musicEnabled: false,
      language: 'EN',
      isMenuOpen: false,
      isUploading: false,

      setTheme: (theme) => set({ theme }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setMusicEnabled: (enabled) => {
        AudioManager.toggleMusic(enabled);
        set({ musicEnabled: enabled });
      },
      setLanguage: (language) => set({ language }),
      setIsMenuOpen: (isOpen) => set({ isMenuOpen: isOpen }),
      toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
      setIsUploading: (isUploading) => set({ isUploading }),
    }),
    {
      name: 'ashborn-store-settings',
      partialize: (state) => ({ 
        theme: state.theme, 
        soundEnabled: state.soundEnabled, 
        musicEnabled: state.musicEnabled, 
        language: state.language 
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Re-apply music state after hydration
          setTimeout(() => {
            AudioManager.toggleMusic(state.musicEnabled);
          }, 100);
        }
      }
    }
  )
);
