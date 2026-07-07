import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: any;
  avatarUrl: string | null;
  points: number;
  credits: number;
  referralCode: string;
  loginStreak: number;
  lastClaimDate: string | null;
  role: 'User' | 'Operator' | 'Seller' | 'King';
  rememberMe: boolean;
  setUser: (user: any) => void;
  setAvatar: (url: string) => void;
  setRole: (role: AuthState['role']) => void;
  setRememberMe: (rememberMe: boolean) => void;
  addPoints: (points: number) => void;
  addCredits: (credits: number) => void;
  spins: number;
  addSpins: (count: number) => void;
  claimDailyReward: () => void;
  logout: () => void;
  updateUserProfile: (data: Partial<any>) => void;
  setGlobalField: (field: string, value: any) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: (() => {
        try {
          const stored = localStorage.getItem('ashborn_user_data');
          if (stored) return JSON.parse(stored);
          
          const legacyUser = localStorage.getItem('username');
          const legacyAvatar = localStorage.getItem('avatar') || localStorage.getItem('user_avatar');
          
          if (legacyUser || legacyAvatar) {
              return { username: legacyUser, avatar: legacyAvatar };
          }
          return null;
        } catch { return null; }
      })(),
      avatarUrl: localStorage.getItem('user_avatar') || null,
      points: 0,
      credits: 0,
      spins: 1,
      referralCode: '',
      loginStreak: 0,
      lastClaimDate: null,
      role: 'User',
      rememberMe: false,
      setUser: (user) => set({ user, referralCode: user?.id?.substring(0, 8) || '' }),
      setAvatar: (url) => {
        localStorage.setItem('user_avatar', url);
        set({ avatarUrl: url });
      },
      setRole: (role) => set({ role }),
      setRememberMe: (rememberMe) => set({ rememberMe }),
      addPoints: (points) => set((state) => ({ points: state.points + points })),
      addCredits: (credits) => set((state) => ({ credits: state.credits + credits })),
      addSpins: (count) => set((state) => ({ spins: state.spins + count })),
      
      claimDailyReward: () => {
        const state = get();
        const today = new Date().toISOString().split('T')[0];
        
        if (state.lastClaimDate === today) return;

        let newStreak = state.loginStreak + 1;
        let reward = 20;

        if (newStreak >= 16 && newStreak <= 24) reward = 25;
        if (newStreak >= 25 && newStreak <= 30) reward = 30;
        if (newStreak > 30) {
            newStreak = 1;
            reward = 20;
        }

        set({
            points: state.points + reward,
            loginStreak: newStreak,
            lastClaimDate: today
        });
      },
      
      logout: () => {
        window.location.replace('/');
        localStorage.clear();
        sessionStorage.clear();
        set({ user: null });
      },

      setGlobalField: (field, value) => set({ [field]: value }),
      updateUserProfile: (data) => set((state) => {
        const currentUser = state.user || {};
        const newUser = { ...currentUser, ...data };
        
        if (newUser.ashId) {
          localStorage.setItem('ashborn_profile_' + newUser.ashId, JSON.stringify({
            avatar: newUser.avatar,
            bio: newUser.bio
          }));
        }
        
        // Save global user data immediately
        localStorage.setItem('ashborn_user_data', JSON.stringify({
          username: newUser.username || newUser.alias,
          avatar: newUser.avatar,
          role: newUser.role,
          id: newUser.id,
          ashId: newUser.ashId
        }));
        
        if (newUser.username) {
            localStorage.setItem('username', newUser.username);
        }
        if (newUser.avatar) {
            localStorage.setItem('avatar', newUser.avatar);
            localStorage.setItem('user_avatar', newUser.avatar);
        }
        
        return { user: newUser };
      })
    }),
    {
      name: 'ashborn-auth-storage',
      partialize: (state) => ({ 
        user: state.user,
        points: state.points,
        credits: state.credits,
        spins: state.spins,
        referralCode: state.referralCode,
        loginStreak: state.loginStreak,
        lastClaimDate: state.lastClaimDate,
        role: state.role,
        rememberMe: state.rememberMe
      })
    }
  )
);
