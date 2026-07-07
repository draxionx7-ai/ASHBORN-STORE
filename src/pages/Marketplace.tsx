import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { GlitchTitle } from '../components/GlitchTitle';
import { supabase } from '../lib/supabase';
import { Search, UploadCloud } from 'lucide-react';
import { UploadModal } from '../components/UploadModal';
import { useAuthStore } from '../store/authStore';
import { useCategoryStore } from '../store/categoryStore';
import { useStore } from '../store/index';

export const Marketplace: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categoryParam = searchParams.get('category');
  const typeParam = searchParams.get('type');
  
  const currentType = typeParam || 'all';
  
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<any[]>([]);
  const { isUploading, setIsUploading } = useStore();
  const { categories } = useCategoryStore();
  const { user } = useAuthStore();

  const currentCategory = categoryParam || 'ALL';

  useEffect(() => {
    // Simulate Supabase fetch
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (error) throw error;
        setProducts(data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setTimeout(() => setLoading(false), 500); // fast simulated delay
      }
    };
    fetchProducts();
  }, [currentCategory]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text={currentCategory === 'ALL' ? "MARKETPLACE" : currentCategory} className="text-3xl md:text-5xl" />
        
        {/* Search */}
        <div className="relative border border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(168,85,247,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex items-center p-6 focus-within:border-purple-500 transition-colors rounded-xl overflow-hidden">
          <Search size={16} className="text-purple-500 ml-2" />
          <input type="text" placeholder="QUERY DATABASE..." className="w-full bg-transparent border-none text-white placeholder-purple-900/50 rounded p-3 focus:outline-none focus:ring-0" />
        </div>
        
        {/* Categories (Local sub-filters) */}
        <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Link to={`/marketplace?category=${currentCategory}&type=all`} className={`whitespace-nowrap px-4 py-1.5 border ${currentType === 'all' ? 'border-purple-500 text-purple-400 bg-purple-900/20' : 'border-purple-500/40 text-gray-400'} interactive-box shadow-[0_0_15px_rgba(168,85,247,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md text-[10px] hover:text-purple-400 hover:border-purple-500 uppercase tracking-widest transition-colors rounded-lg`}>
            ALL ASSETS
          </Link>

          {(categories.find(c => c.name === currentCategory)?.tags || ['FREE', 'PAID']).map(cat => (
            <Link key={cat} to={`/marketplace?category=${currentCategory}&type=${cat.toLowerCase()}`} className={`whitespace-nowrap px-4 py-1.5 border ${currentType === cat.toLowerCase() ? 'border-purple-500 text-purple-400 bg-purple-900/20' : 'border-purple-500/40 text-gray-400'} interactive-box shadow-[0_0_15px_rgba(168,85,247,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md text-[10px] hover:text-purple-400 hover:border-purple-500 uppercase tracking-widest transition-colors rounded-lg`}>
              {cat}
            </Link>
          ))}
        </div>
      </header>

      {loading ? (
        <div className="text-purple-500 text-xs tracking-widest animate-pulse">
          FETCHING PROTOCOL ENVELOPE...
        </div>
      ) : (
        <div className="space-y-8 bg-[#0a0a0e]/90 backdrop-blur-md border border-purple-500/40 rounded-2xl p-6 shadow-sm mb-6">
          
          <div className="flex justify-between items-center mb-5 border-b border-purple-500/40 pb-4">
             <h3 className="text-purple-500 text-[14px] font-black uppercase tracking-[0.2em]">{currentCategory} MODULES</h3>
             <button 
                onClick={() => setIsUploading(true)} 
                className="flex items-center gap-2 bg-gradient-to-r from-purple-900 to-black border border-purple-500 text-white px-6 py-2 rounded-xl text-xs uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:border-purple-400 transition-all hover:scale-[1.02]"
             >
                <UploadCloud size={16} className="text-purple-400" />
                UPLOAD DATA
             </button>
          </div>

          <div className="space-y-12">
            {/* FREE SECTION */}
            {(currentType === 'all' || currentType === 'free') && (
              <div>
                <h3 className="text-purple-400 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4 border-b border-purple-500/20 pb-2">FREE ASSETS</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="group border border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(168,85,247,0.1)] bg-[#050508]/80 p-6 cursor-pointer transition-all ease-out duration-500 hover:border-purple-500 hover:bg-purple-900/10 flex flex-col justify-between h-[200px] rounded-xl overflow-hidden">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-[9px] text-gray-400 px-2 py-0.5 border border-purple-500/30 bg-purple-900/20 rounded">SCRIPT</span>
                            <span className="text-gold text-xs">★ 4.8</span>
                          </div>
                          <h3 className="font-bold mb-1 text-sm group-hover:text-purple-400 transition-colors">Bypass Router v{i}.0</h3>
                          <p className="text-gray-500 text-[10px] mb-2"><Link to="/user/net_runner" className="text-purple-500 hover:underline">@net_runner</Link></p>
                          <p className="text-gray-400 text-[10px] line-clamp-2">Standard protocol wrapper for dodging basic firewall pings.</p>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-purple-500/20">
                          <span className="font-bold text-sm text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">FREE</span>
                          <button className="text-[9px] uppercase tracking-widest border border-purple-500/50 text-purple-400 px-4 py-1.5 hover:bg-purple-600 hover:text-white transition-colors rounded">
                            ACQUIRE
                          </button>
                        </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PAID SECTION */}
            {(currentType === 'all' || currentType === 'paid') && (
              <div>
                <h3 className="text-purple-400 text-[11px] font-extrabold uppercase tracking-[0.2em] mb-4 border-b border-purple-500/20 pb-2">PAID / PREMIUM ASSETS</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[4, 5, 6].map(i => (
                    <div key={i} className="group border border-purple-500/50 interactive-box shadow-[0_0_20px_rgba(168,85,247,0.15)] bg-gradient-to-br from-[#0a0a0e] to-purple-900/10 p-6 cursor-pointer transition-all ease-out duration-500 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] flex flex-col justify-between h-[200px] rounded-xl overflow-hidden">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-[9px] text-purple-300 px-2 py-0.5 border border-purple-500/50 bg-purple-500/20 rounded font-bold">PREMIUM</span>
                            <span className="text-gold text-xs font-bold">★ 5.0</span>
                          </div>
                          <h3 className="font-bold mb-1 text-sm text-white group-hover:text-purple-300 transition-colors">Quantum Decryptor v{i}.0</h3>
                          <p className="text-gray-500 text-[10px] mb-2"><Link to="/user/king_admin" className="text-purple-500 hover:underline">@king_admin</Link></p>
                          <p className="text-gray-400 text-[10px] line-clamp-2">High-level encryption breaking tool for enterprise networks.</p>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-purple-500/30">
                          <span className="font-bold text-sm text-white">1999 Credits (₹199.9)</span>
                          
                          <div className="flex gap-2">
                            <button onClick={() => alert('P2P Contact Details:\nTelegram: @seller_username\nUPI: seller@upi')} className="text-[9px] uppercase font-bold tracking-widest border border-purple-400 bg-purple-900/30 text-purple-300 px-3 py-1.5 hover:bg-purple-500 hover:text-white transition-colors rounded">
                              BUY P2P
                            </button>
                            <button onClick={() => {
                               if (useAuthStore.getState().credits >= 1999) {
                                  useAuthStore.getState().addCredits(-1999);
                                  alert('Purchase Successful! Credits deducted and sent to seller.');
                               } else {
                                  alert('Insufficient Credits! Exchange rate is 10 Credits = ₹1.');
                               }
                            }} className="text-[9px] uppercase font-bold tracking-widest border border-purple-400 bg-purple-900/30 text-purple-300 px-3 py-1.5 hover:bg-purple-500 hover:text-white transition-colors rounded">
                              BUY (1999 CR)
                            </button>
                          </div>

                        </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      
    </div>
  );
};
