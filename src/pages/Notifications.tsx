import React, { useEffect } from 'react';
import { useNotificationStore } from '../store/notificationStore';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export const Notifications = () => {
  const { notifications, setNotifications, wipeAllData } = useNotificationStore();
  const navigate = useNavigate();

  const fetchNotification = () => {
    try {
      // Simulate fetching from active backend
      const stored = localStorage.getItem('ashborn_notifications');
      let parsed = stored ? JSON.parse(stored) : null;
      if (!parsed) {
        parsed = [];
      }
      setNotifications(parsed);
    } catch (e) {
      console.error(e);
      setNotifications([]);
    }
  };

  useEffect(() => {
    fetchNotification();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-50 min-h-screen w-full bg-[#050508] text-white flex flex-col font-mono">
      <div className="flex justify-between items-center p-6 border-b border-purple-500/20 shrink-0">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-purple-400 hover:text-cyan-400 transition-colors uppercase tracking-[0.2em] font-bold text-[10px]">
          <ChevronLeft size={16} /> BACK / CLOSE
        </button>
        <h2 className="text-sm md:text-xl font-bold tracking-[0.3em] uppercase text-cyan-500 dark:text-purple-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">GLOBAL NOTIFICATION HUB</h2>
        <div className="flex gap-4">
          <button onClick={fetchNotification} className="hidden md:block text-xs text-green-500 hover:text-green-400 uppercase tracking-widest border border-green-500/30 px-3 py-1 rounded-md bg-green-500/10">
            FORCE RELOAD
          </button>
          <button onClick={wipeAllData} className="text-[10px] text-red-500 hover:text-red-400 uppercase tracking-widest border border-red-500/30 px-3 py-1 rounded-md bg-red-500/10">
            MARK ALL READ
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-12 w-full max-w-4xl mx-auto flex flex-col gap-2">
        {notifications.length > 0 ? (
          notifications.map((n) => (
            <div key={n.id} className="p-4 border-b border-purple-500/20 hover:bg-purple-900/10 transition">
              <h3 className="text-sm font-bold text-white">{n.title || 'SYSTEM ALERT'}</h3>
              <p className="text-sm text-gray-400 mt-1">{n.message || (n as any).msg}</p>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 mt-10 tracking-widest uppercase">No new notifications found in the global hub.</p>
        )}
      </div>
    </div>
  );
};
