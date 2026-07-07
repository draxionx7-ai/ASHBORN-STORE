import React, { useState } from 'react';
import { Search as SearchIcon, History } from 'lucide-react';

export const Search = () => {
  const [query, setQuery] = useState('');
  const [history] = useState(['Bypass Router', 'API Keys', 'Zero-Day']);
  const [suggestions] = useState(['Exploit v2', 'Database Breach', 'Network Script']);

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-[#050508] border border-purple-500/30 rounded-xl mt-32">
      <div className="relative flex items-center bg-black border border-purple-500 rounded-lg p-2">
        <SearchIcon className="text-purple-500 mr-2" size={20} />
        <input 
          type="text" 
          placeholder="Query Database..." 
          className="bg-transparent text-white w-full outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((s, i) => (
          <button key={i} className="text-xs bg-purple-900/30 border border-purple-500/50 px-2 py-1 rounded-full text-purple-200">
            {s}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <h3 className="text-gray-500 text-xs uppercase mb-2 flex items-center">
          <History size={12} className="mr-1" /> Recent History
        </h3>
        {history.map((h, i) => (
          <div key={i} className="text-sm text-gray-300 py-1 border-b border-white/5">{h}</div>
        ))}
      </div>
    </div>
  );
};
