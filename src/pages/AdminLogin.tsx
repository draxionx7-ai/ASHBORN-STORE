import React, { useState, useEffect } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { Crown } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser, setRole } = useAuthStore();

  useEffect(() => {
    if (localStorage.getItem('role') === 'KING') {
      navigate('/king-desk', { replace: true });
    }
  }, [navigate]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Hardcoded bypass strategy
    setTimeout(() => {
      setLoading(false);
      if (email === 'muhai.minun73@gmail.com' && password === '8100232611') {
        const kingData = { id: 'king_' + Date.now(), role: 'ADMIN', alias: 'ASHBORN_KING', systemId: 'KING-001', ashId: 'ASH-KING-001', points: '∞ UNLIMITED', credits: '∞ UNLIMITED', username: 'ASHBORN_KING' };
        setUser(kingData);
        setRole('King');
        localStorage.setItem('ashborn_user', JSON.stringify(kingData));
        localStorage.setItem('role', 'KING');
        localStorage.setItem('isAuthenticated', 'true');
        toast.success('KING ACCESS ESTABLISHED.', { style: { background: '#0a0a0e', color: '#eab308', border: '1px solid #eab308' } });
        navigate('/king-desk', { replace: true });
      } else {
        setError('ACCESS DENIED: UNAUTHORIZED CREDENTIALS.');
      }
    }, 1000);
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center animate-in fade-in duration-700">
      <div className="w-full max-w-md border border-gold/30 bg-[#0a0a0e]/90 backdrop-blur-md p-8 shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl overflow-hidden relative">
        <button type="button" onClick={() => navigate(-1)} className="absolute top-4 left-4 bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 text-[10px] font-extrabold uppercase tracking-widest px-4 py-2 rounded-lg hover:bg-cyan-900/40 hover:shadow-lg shadow-cyan-900/5 dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all flex items-center gap-2 z-50">
          <span>◀</span> BACK
        </button>
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4"><Crown className="text-gold w-12 h-12 drop-shadow-[0_0_15px_rgba(0,0,0,0.1)]" /></div>
          <GlitchTitle text="KING DESK" className="text-3xl mb-2 text-gold" />
          <p className="text-gold/50 text-xs tracking-widest">RESTRICTED AUTHORITY ZONE.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] text-gold/70 uppercase tracking-widest mb-1">KING EMAIL</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] focus:border-gold p-6 text-white text-xs outline-none transition-colors font-mono rounded-xl" 
            />
          </div>
          <div>
            <label className="block text-[10px] text-gold/70 uppercase tracking-widest mb-1">KING PASSWORD</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              className="w-full bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] focus:border-gold p-6 text-white text-xs outline-none transition-colors font-mono rounded-xl" 
            />
          </div>

          {error && (
            <div className="text-red-500 font-mono text-xs uppercase tracking-widest  mt-2">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full bg-gold text-black font-bold text-xs uppercase tracking-widest p-4 mt-4 hover:bg-gold/90 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-xl">
            {loading ? 'VERIFYING KEY...' : 'SYNCHRONIZE BYPASS AUTH'}
          </button>
        </form>
      </div>
    </div>
  );
};
