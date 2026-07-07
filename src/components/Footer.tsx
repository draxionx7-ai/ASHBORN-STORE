import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const Footer: React.FC = () => {
  
  const handleKingAccess = () => {
    if (localStorage.getItem('role') === 'KING') {
      navigate('/king-desk');
    } else {
      alert("Unauthorized Access.");
    }
  };

  const location = useLocation();
  const navigate = useNavigate();


  return (
    <footer className="mt-20 border-t border-cyan-500/40 dark:border-purple-500/40 bg-[#0a0a0e]/90 backdrop-blur-md py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {location.pathname === '/' && (
        <div className="ashborn-store-navigation-container grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 select-none mb-4">
              <span className="text-gold text-xl">⚡</span>
              <span className="text-cyan-500 dark:text-purple-500 font-bold tracking-wider">ASHBORN STORE</span>
            </div>
            <p className="text-gray-500 text-xs max-w-sm leading-relaxed">
              The definitive digital black-market and hacker terminal. 
              Authorized personnel only. All access monitored and logged.
            </p>
          </div>

          <div>
            <h4 className="text-gray-300 text-[10px] uppercase tracking-widest mb-4">Navigation</h4>
            <ul className="space-y-2 text-xs text-gray-500">
              <li><Link to="/marketplace" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Marketplace</Link></li>
              <li><Link to="/files" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Vault</Link></li>
              <li><Link to="/leaderboard" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Hall of Fame</Link></li>
              <li><Link to="/blog" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-300 text-[10px] uppercase tracking-widest mb-4">Legal</h4>
            <ul className="space-y-2 text-xs text-gray-500">
              <li><Link to="/terms" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/support" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">Support</Link></li>
              <li><Link to="/status" className="hover:text-cyan-500 dark:text-purple-500 transition-colors">System Status</Link></li>
            </ul>
          </div>
        </div>
        )}

        <div className="divider mt-8 mb-4" />
        
        <div className="flex flex-col md:flex-row items-center justify-between text-[10px] text-slate-400 dark:text-gray-600">
          <p>© 2026 ASHBORN STORE. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span onClick={handleKingAccess} className="cursor-pointer hover:text-white">SYS.VER: 1.0.0</span>
            <span className="text-green-500">SECURE CONNECTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
