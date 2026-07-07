import React, { useState } from 'react';
import { X, Download, FileArchive, Search, Loader2 } from 'lucide-react';

const MOCK_FILES = [
  { id: '1', name: 'Bypass Router', version: 'v1.0', category: 'FREE', downloadLink: '#', date: '2023-01-01' },
  { id: '2', name: 'Quantum Decryptor', version: 'v4.0', category: 'PAID', downloadLink: '#', date: '2023-02-01' },
  { id: '3', name: 'Mod Menu Beta', version: 'v2.0', category: 'FREE', downloadLink: '#', date: '2023-03-01' },
  { id: '4', name: 'Ghost Proxy Script', version: 'v1.1', category: 'PAID', downloadLink: '#', date: '2023-04-01' },
  { id: '5', name: 'Unlimited Points Glitch', version: 'v3.2', category: 'FREE', downloadLink: '#', date: '2023-05-01' },
  { id: '6', name: 'Admin Dashboard Exploit', version: 'v1.0', category: 'PAID', downloadLink: '#', date: '2023-06-01' },
];

export const FileBrowserModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'FREE' | 'PAID'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'RECENT' | 'NAME'>('RECENT');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredFiles = MOCK_FILES.filter(f => {
    const categoryMatch = activeCategory === 'ALL' || f.category === activeCategory;
    const searchMatch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  }).sort((a, b) => {
    if (sortBy === 'NAME') {
      return a.name.localeCompare(b.name);
    } else {
      // Sort by recent (id descending as a proxy)
      return parseInt(b.id) - parseInt(a.id);
    }
  });

  const handleDownload = (file: any) => {
    if (file.category === 'PAID') {
      alert('Insufficient Permissions. Must acquire file first.');
      return;
    }
    
    setDownloadingId(file.id);
    setTimeout(() => {
      setDownloadingId(null);
      alert('Download initiated.');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050508]/90 backdrop-blur-md p-4 animate-in fade-in duration-300 font-mono text-white">
      <div className="w-full max-w-4xl bg-[#0a0a0e] border border-purple-500/50 rounded-xl p-6 shadow-[0_0_20px_rgba(168,85,247,0.2)] flex flex-col h-[80vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-purple-500/30 shrink-0">
          <h2 className="text-purple-400 font-bold uppercase tracking-[0.2em] flex items-center gap-2">
            <FileArchive size={20} /> INTERACTIVE FILE BROWSER
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 shrink-0 justify-between items-start md:items-center">
          {/* Category Selector */}
          <div className="flex gap-4">
            {['ALL', 'FREE', 'PAID'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-6 py-2 rounded-lg text-xs font-bold tracking-widest uppercase transition-all ${
                  activeCategory === cat 
                    ? 'bg-purple-900/40 border border-purple-500 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                    : 'bg-black/20 border border-purple-500/20 text-gray-400 hover:border-purple-500/50 hover:text-purple-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            {/* Search */}
            <div className="relative flex-1 md:w-48">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-purple-500">
                <Search size={14} />
              </div>
              <input 
                type="text" 
                placeholder="SEARCH..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-purple-500/30 text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            
            {/* Sort */}
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-black/40 border border-purple-500/30 text-purple-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 transition-colors uppercase tracking-widest appearance-none outline-none"
            >
              <option value="RECENT">Recent</option>
              <option value="NAME">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* File List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {filteredFiles.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 border border-dashed border-purple-500/30 rounded-xl bg-purple-900/5">
              <FileArchive size={48} className="text-purple-500/50 mb-4" />
              <h3 className="text-purple-400 font-bold tracking-widest mb-2 uppercase">No files found matching your criteria.</h3>
              <p className="text-gray-500 text-xs">Adjust your search or filter parameters to find what you are looking for.</p>
              <button 
                onClick={() => {setSearchQuery(''); setActiveCategory('ALL');}} 
                className="mt-4 px-4 py-2 border border-purple-500/30 rounded text-xs text-purple-400 hover:bg-purple-900/20 hover:text-purple-300 transition-colors uppercase tracking-widest font-bold"
              >
                Clear Filter
              </button>
            </div>
          ) : (
            filteredFiles.map(file => (
              <div key={file.id} className="group border border-purple-500/30 bg-black/40 hover:bg-purple-900/10 p-4 rounded-xl flex items-center justify-between transition-all hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className={`text-[9px] px-2 py-0.5 rounded uppercase font-bold tracking-widest ${
                      file.category === 'FREE' ? 'bg-green-900/30 text-green-400 border border-green-500/30' : 'bg-purple-900/30 text-purple-400 border border-purple-500/30'
                    }`}>
                      {file.category}
                    </span>
                    <span className="font-bold text-sm text-white group-hover:text-purple-300 transition-colors">
                      {file.name} <span className="text-[10px] text-purple-400 font-normal">{file.version}</span>
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500">ID: FILE-{file.id.padStart(4, '0')}</span>
                </div>
                
                <button 
                  className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                    downloadingId === file.id 
                      ? 'border-cyan-400 text-cyan-400 bg-cyan-900/40 cursor-wait' 
                      : 'border-cyan-500/50 bg-cyan-900/20 hover:bg-cyan-500 hover:text-black text-cyan-400'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleDownload(file);
                  }}
                  disabled={downloadingId === file.id}
                >
                  {downloadingId === file.id ? (
                    <>
                      <Loader2 size={14} className="animate-spin" /> DOWNLOADING...
                    </>
                  ) : (
                    <>
                      <Download size={14} /> DOWNLOAD
                    </>
                  )}
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
