import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const SecurityValidation: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const location = useLocation();
  const mode = location.state?.mode || 'login';

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 8)); // Faster speed
    }, 50);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        // Now navigate to actual login page with the requested mode
        window.location.href = '/login?mode=' + mode;
      }, 200);
    }
  }, [progress, mode]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508]">
      <h1 className="text-2xl font-black text-cyan-400 uppercase tracking-widest">
        {mode === 'login' ? 'LOGIN ACCESS' : 'REGISTRATION'}
      </h1>
      <p className="text-purple-500 text-[10px] uppercase tracking-[0.3em] mb-8">
        ESTABLISH YOUR IDENTITY.
      </p>
      <div className="w-64 h-1 bg-purple-900 rounded-full overflow-hidden">
        <div 
          className="h-full bg-cyan-500 transition-all duration-75 ease-linear" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="mt-4 text-[9px] text-purple-400 font-mono">
        {progress < 100 ? `SYNCING SECURITY KEYS... ${progress}%` : 'IDENTITY VERIFIED.'}
      </p>
    </div>
  );
};
