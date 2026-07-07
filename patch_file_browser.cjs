const fs = require('fs');

let code = fs.readFileSync('src/components/FileBrowserModal.tsx', 'utf-8');

// 1. Add 'version' property
code = code.replace(
  "const MOCK_FILES = [",
  `const MOCK_FILES = [
  { id: '1', name: 'Bypass Router', version: 'v1.0', category: 'FREE', downloadLink: '#', date: '2023-01-01' },
  { id: '2', name: 'Quantum Decryptor', version: 'v4.0', category: 'PAID', downloadLink: '#', date: '2023-02-01' },
  { id: '3', name: 'Mod Menu Beta', version: 'v2.0', category: 'FREE', downloadLink: '#', date: '2023-03-01' },
  { id: '4', name: 'Ghost Proxy Script', version: 'v1.1', category: 'PAID', downloadLink: '#', date: '2023-04-01' },
  { id: '5', name: 'Unlimited Points Glitch', version: 'v3.2', category: 'FREE', downloadLink: '#', date: '2023-05-01' },
  { id: '6', name: 'Admin Dashboard Exploit', version: 'v1.0', category: 'PAID', downloadLink: '#', date: '2023-06-01' },
];

// Removed old MOCK_FILES`
);

code = code.replace(
  /const MOCK_FILES = \[\n  \{ id: '1', name: 'Bypass Router v1\.0', category: 'FREE', downloadLink: '#', date: '2023-01-01' \},\n  \{ id: '2', name: 'Quantum Decryptor v4\.0', category: 'PAID', downloadLink: '#', date: '2023-02-01' \},\n  \{ id: '3', name: 'Mod Menu Beta v2\.0', category: 'FREE', downloadLink: '#', date: '2023-03-01' \},\n  \{ id: '4', name: 'Ghost Proxy Script', category: 'PAID', downloadLink: '#', date: '2023-04-01' \},\n  \{ id: '5', name: 'Unlimited Points Glitch', category: 'FREE', downloadLink: '#', date: '2023-05-01' \},\n  \{ id: '6', name: 'Admin Dashboard Exploit', category: 'PAID', downloadLink: '#', date: '2023-06-01' \},\n\];/,
  ""
);

// 2. Display 'version'
code = code.replace(
  `<span className="font-bold text-sm text-white group-hover:text-purple-300 transition-colors">{file.name}</span>`,
  `<span className="font-bold text-sm text-white group-hover:text-purple-300 transition-colors">{file.name} <span className="text-[10px] text-purple-400 font-normal">{file.version}</span></span>`
);

// 3. Update empty state
code = code.replace(
  `<h3 className="text-purple-400 font-bold tracking-widest mb-2 uppercase">No Files Found</h3>\n              <p className="text-gray-500 text-xs">Adjust your search or filter parameters to find what you are looking for.</p>`,
  `<h3 className="text-purple-400 font-bold tracking-widest mb-2 uppercase">No files found matching your criteria.</h3>\n              <button onClick={() => {setSearchQuery(''); setActiveCategory('ALL');}} className="mt-4 px-4 py-2 border border-purple-500/30 rounded text-xs text-purple-400 hover:bg-purple-900/20 hover:text-purple-300 transition-colors uppercase tracking-widest font-bold">Clear Filter</button>`
);


fs.writeFileSync('src/components/FileBrowserModal.tsx', code);
