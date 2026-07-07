import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    
    if (cmd === '/home') navigate('/');
    else if (cmd === '/profile') navigate('/profile');
    else if (cmd === '/status') alert('SYSTEM STATUS: ONLINE. PING: 24MS. USERS: 1.2K.');
    else if (cmd === '/marketplace') navigate('/marketplace');
    else if (cmd === '/free') navigate('/free');
    else if (cmd === '/paid') navigate('/paid');
    else if (cmd === '/courses') navigate('/courses');
    else if (cmd === '/login') navigate('/login');
    else alert(`Command unrecognized: ${cmd}`);
    
    setIsOpen(false);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={() => setIsOpen(false)}>
      <div className="w-full max-w-md bg-[#0a0a0e] border border-cyan-400 dark:border-purple-500 rounded-lg p-4 shadow-[0_0_30px_rgba(6,182,212,0.3)] dark:shadow-[0_0_30px_rgba(168,85,247,0.3)]" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-cyan-400 dark:text-purple-400 font-mono mr-2">&gt;</span>
          <input 
            ref={inputRef}
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type command... (e.g., /status, /profile)" 
            className="w-full bg-transparent text-cyan-400 dark:text-purple-400 font-mono outline-none text-sm placeholder-cyan-900 dark:placeholder-purple-900" 
          />
        </form>
      </div>
    </div>
  );
};
