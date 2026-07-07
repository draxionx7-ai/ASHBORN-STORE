const fs = require('fs');
let code = fs.readFileSync('src/pages/Cart.tsx', 'utf-8');

// 1. Update Pricing List
code = code.replace(
  `<span className="block text-[10px] text-purple-300 mt-1">₹10</span>`,
  `<span className="block text-[10px] text-purple-300 mt-1">₹1</span>`
);
code = code.replace(
  `<span className="block text-[10px] text-purple-300 mt-1">₹50</span>`,
  `<span className="block text-[10px] text-purple-300 mt-1">₹5</span>`
);
code = code.replace(
  `<span className="block text-[10px] text-purple-300 mt-1">₹100</span>`,
  `<span className="block text-[10px] text-purple-300 mt-1">₹10</span>`
);

// 2. Update Total Amount live calculation
code = code.replace(
  `Total Amount: <span className="text-white">₹ {amount || 0}</span>`,
  `Total Amount: <span className="text-white">₹ {(Number(amount) / 10).toFixed(2) || 0}</span>`
);

// 3. Add Withdrawal Section
const withdrawalSection = `
      {/* Withdrawal Section */}
      <div className="p-6 border border-orange-500/30 rounded-xl bg-black/40 shadow-[0_0_15px_rgba(249,115,22,0.1)] mt-8">
        <h2 className="text-orange-400 font-bold text-[10px] tracking-widest uppercase mb-6">// WITHDRAWAL CENTER</h2>
        
        <form onSubmit={(e) => {
          e.preventDefault();
          toast.success('Withdrawal Request Submitted');
        }} className="space-y-4">
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">WITHDRAWAL AMOUNT (CREDITS)</label>
            <input required placeholder="Min 100" type="number" min="100" className="w-full bg-black/50 border border-orange-500/30 focus:border-orange-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">UPI / PAYMENT ADDRESS</label>
            <input required placeholder="Enter UPI ID or Address" type="text" className="w-full bg-black/50 border border-orange-500/30 focus:border-orange-500 p-4 text-white text-xs outline-none rounded-lg transition-colors" />
          </div>
          
          <button 
            type="submit" 
            className="w-full py-4 mt-2 bg-orange-600/20 border border-orange-500 text-orange-400 hover:bg-orange-600 hover:text-white rounded-lg text-sm uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all"
          >
            REQUEST WITHDRAWAL
          </button>
        </form>

        <div className="mt-8">
          <h3 className="text-[10px] text-gray-400 uppercase tracking-widest mb-4">Withdrawal History</h3>
          <div className="bg-black/50 border border-orange-500/20 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-orange-900/20 text-orange-400">
                <tr>
                  <th className="p-3 font-bold uppercase tracking-widest">Date</th>
                  <th className="p-3 font-bold uppercase tracking-widest">Amount</th>
                  <th className="p-3 font-bold uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-t border-orange-500/10 hover:bg-orange-900/10">
                  <td className="p-3">2026-07-01</td>
                  <td className="p-3">500 CR</td>
                  <td className="p-3 text-green-400">Completed</td>
                </tr>
                <tr className="border-t border-orange-500/10 hover:bg-orange-900/10">
                  <td className="p-3">2026-07-05</td>
                  <td className="p-3">200 CR</td>
                  <td className="p-3 text-yellow-400">Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
`;

code = code.replace(
  /(<button \n\s*type="submit" \n\s*className="w-full py-4 mt-2 bg-cyan-600\/20[^>]*>\n\s*SUBMIT PAYMENT REQUEST\n\s*<\/button>\n\s*<\/form>\n\s*<\/div>)/,
  `$1\n${withdrawalSection}`
);

fs.writeFileSync('src/pages/Cart.tsx', code);
