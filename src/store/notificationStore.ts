import { create } from 'zustand';

export interface Notification {
  id: string;
  title?: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (message: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  setNotifications: (notifications: Notification[]) => void;
  wipeAllData: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  setNotifications: (notifications) => set({ notifications }),
  addNotification: (message) => set((state) => {
    const newN = {
      id: Date.now().toString(),
      message,
      timestamp: new Date().toISOString(),
      read: false
    };
    const newNotifications = [newN, ...state.notifications];
    localStorage.setItem('ashborn_notifications', JSON.stringify(newNotifications));
    return { notifications: newNotifications };
  }),
  markAsRead: (id) => set((state) => {
    const newNotifications = state.notifications.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem('ashborn_notifications', JSON.stringify(newNotifications));
    return { notifications: newNotifications };
  }),
  markAllAsRead: () => set((state) => {
    const newNotifications = state.notifications.map(n => ({ ...n, read: true }));
    localStorage.setItem('ashborn_notifications', JSON.stringify(newNotifications));
    return { notifications: newNotifications };
  }),
  wipeAllData: () => set((state) => {
    localStorage.removeItem('ashborn_notifications');
    return { notifications: [] };
  })
}));