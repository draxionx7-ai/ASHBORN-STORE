const fs = require('fs');
let code = fs.readFileSync('src/pages/Cart.tsx', 'utf-8');

code = code.replace(
  /\{\/\* Custom UPI Payment Banner Placeholder \*\/\}[\s\S]*?<\/div>/,
  ""
);

const pricingTableAndContact = `
        {/* Contact to Buy */}
        <div className="flex flex-col items-center mb-6 mt-2">
          <a href="https://t.me/admin" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-purple-900/40 hover:bg-purple-600 border border-purple-500 text-purple-300 hover:text-white px-6 py-2 rounded-full text-xs uppercase font-bold tracking-widest transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]">
            Message Admin on Telegram
          </a>
        </div>

        {/* Pricing List */}
        <div className="mb-6 border border-purple-500/30 rounded-xl bg-purple-900/10 p-4">
          <h3 className="text-[10px] text-purple-400 font-bold uppercase tracking-widest mb-3 text-center">Pricing List</h3>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="border border-purple-500/20 bg-black/40 rounded-lg py-2">
              <span className="block text-xs font-bold text-white">10 Credits</span>
              <span className="block text-[10px] text-purple-300 mt-1">₹10</span>
            </div>
            <div className="border border-purple-500/20 bg-black/40 rounded-lg py-2">
              <span className="block text-xs font-bold text-white">50 Credits</span>
              <span className="block text-[10px] text-purple-300 mt-1">₹50</span>
            </div>
            <div className="border border-purple-500/20 bg-black/40 rounded-lg py-2">
              <span className="block text-xs font-bold text-white">100 Credits</span>
              <span className="block text-[10px] text-purple-300 mt-1">₹100</span>
            </div>
          </div>
        </div>
`;

code = code.replace(
  /(<div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-black\/50 p-4 rounded-lg border border-cyan-500\/20 mb-6">[\s\S]*?<\/div>)/,
  `$1\n${pricingTableAndContact}`
);

const inputFieldReplace = `<div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">PURCHASE AMOUNT (CREDITS)</label>
            <input required placeholder="10 - 100" value={amount} onChange={e=>setAmount(e.target.value)} type="number" min="1" className="w-full bg-black/50 border border-cyan-500/30 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>
          
          <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-lg p-3 text-center shadow-[0_0_10px_rgba(6,182,212,0.1)]">
            <span className="text-[12px] font-bold text-cyan-400 tracking-widest uppercase">
              Total Amount: <span className="text-white">₹ {amount || 0}</span>
            </span>
          </div>`;

code = code.replace(
  /<div>\s*<label className="block text-\[10px\] text-gray-400 uppercase tracking-widest mb-1">PURCHASE AMOUNT \(CREDITS\)<\/label>\s*<input required value=\{amount\} onChange=\{e=>setAmount\(e\.target\.value\)\} type="number" min="1" className="w-full bg-black\/50 border border-cyan-500\/30 focus:border-cyan-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" \/>\s*<\/div>/,
  inputFieldReplace
);

fs.writeFileSync('src/pages/Cart.tsx', code);
