import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Check, X, Send, CreditCard, Gift, PowerOff, Image as ImageIcon , Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import { fetchDatabase, updateRecord, deleteRecord, insertRecord } from '../services/dbHandler';
import { useAdminStore } from '../store/adminStore';
import { useNotificationStore } from '../store/notificationStore';
import { useCategoryStore } from '../store/categoryStore';

export const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(true);

  const { paymentRequests, acceptPaymentRequest, rejectPaymentRequest, addVoucher } = useAdminStore();
  const { addNotification } = useNotificationStore();

  useEffect(() => {
    // Only KING can access this
    if (localStorage.getItem('role')?.toUpperCase() !== 'KING') {
      navigate('/admin/login', { replace: true });
    } else {
      setIsVerifying(false);
    }
  }, [navigate]);

  const [activeTab, setActiveTab] = useState<'PAYMENTS' | 'INJECT' | 'BROADCAST' | 'VOUCHERS' | 'USERS' | 'UPLOADS' | 'TASKS' | 'CATEGORIES'>('PAYMENTS');
  const { categories, addCategory, deleteCategory, addTag, removeTag } = useCategoryStore();
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState('from-cyan-400 to-sky-400');
  const [tagInputs, setTagInputs] = useState<Record<string, string>>({});
  const [isKingMode, setIsKingMode] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [uploads, setUploads] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskLink, setNewTaskLink] = useState('');
  const [newTaskReward, setNewTaskReward] = useState('50');
  const [vouchers, setVouchers] = useState<any[]>([]);
  
  useEffect(() => {
    const loadData = async () => {
      setUsers(await fetchDatabase('users'));
      setUploads(await fetchDatabase('uploads'));
      setVouchers(await fetchDatabase('vouchers'));
      setTasks(await fetchDatabase('tasks'));
    };
    if (!isVerifying) loadData();
  }, [isVerifying]);
  
  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle || !newTaskLink) return;
    const newTask = { id: 'TSK-' + Math.random().toString(36).substring(2, 6).toUpperCase(), title: newTaskTitle, type: 'url', url: newTaskLink, reward: Number(newTaskReward) };
    await insertRecord('tasks', newTask);
    setTasks(prev => [...prev, newTask]);
    toast.success('Task Created');
    setNewTaskTitle('');
    setNewTaskLink('');
    setNewTaskReward('50');
  };
  
  const handleUpdateRecord = async (table: string, id: string | number, field: string, value: any) => {
    await updateRecord(table, id, { [field]: value });
    toast.success(`Updated ${field} for ${table} record ${id}`);
    // Optimistic UI update
    if (table === 'users') setUsers(prev => prev.map(u => u.id === id ? { ...u, [field]: value } : u));
    if (table === 'uploads') setUploads(prev => prev.map(u => u.id === id ? { ...u, [field]: value } : u));
    if (table === 'vouchers') setVouchers(prev => prev.map(v => v.id === id ? { ...v, [field]: value } : v));
    if (table === 'tasks') setTasks(prev => prev.map(t => t.id === id ? { ...t, [field]: value } : t));
  };
  
  const handleDeleteRecord = async (table: string, id: string | number) => {
    await deleteRecord(table, id);
    toast.success(`Deleted ${table} record ${id}`);
    if (table === 'users') setUsers(prev => prev.filter(u => u.id !== id));
    if (table === 'uploads') setUploads(prev => prev.filter(u => u.id !== id));
    if (table === 'vouchers') setVouchers(prev => prev.filter(v => v.id !== id));
    if (table === 'tasks') setTasks(prev => prev.filter(t => t.id !== id));
  };


  // Direct Credit Injection
  const [injectUserId, setInjectUserId] = useState('');
  const [injectAmount, setInjectAmount] = useState('');

  // Broadcast
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [broadcastTarget, setBroadcastTarget] = useState('All');

  // Vouchers
  const [voucherValue, setVoucherValue] = useState('');
  const [voucherUses, setVoucherUses] = useState('');
  const [voucherHours, setVoucherHours] = useState('');
  const [generatedVoucher, setGeneratedVoucher] = useState('');

  const [viewScreenshot, setViewScreenshot] = useState<string | null>(null);

  if (isVerifying) return <div className="min-h-screen bg-[#050508] text-white flex items-center justify-center font-mono">VERIFYING AUTHORITY...</div>;

  
  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;
    addCategory({ name: newCatName.toUpperCase(), color: newCatColor, tags: ['FREE', 'PAID'] });
    setNewCatName('');
    toast.success('Category created');
  };

  const handleAddTag = (catId: string) => {
    const tag = tagInputs[catId];
    if (!tag) return;
    addTag(catId, tag.toUpperCase());
    setTagInputs(prev => ({ ...prev, [catId]: '' }));
    toast.success('Tag added');
  };

  const handleInjectCredits = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Injected ${injectAmount} Credits to ${injectUserId}`);
    setInjectUserId('');
    setInjectAmount('');
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification(`[${broadcastTarget.toUpperCase()}] ${broadcastMsg}`);
    toast.success('Broadcast Transmitted');
    setBroadcastMsg('');
  };

  const handleGenerateVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const code = 'KING-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    const expiryTime = Date.now() + (Number(voucherHours) * 60 * 60 * 1000);
    
    addVoucher({
      code,
      creditValue: Number(voucherValue),
      maxUses: Number(voucherUses),
      expiryTime
    });

    setGeneratedVoucher(code);
    toast.success('Voucher Generated');
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white p-6 pt-24 font-mono">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0 flex flex-col gap-2">
          <div className="bg-black/40 border border-purple-500/50 rounded-xl p-4 mb-4 text-center">
            <Shield className="w-12 h-12 text-purple-500 mx-auto mb-2" />
            <h2 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 uppercase tracking-widest text-sm">KING'S DOMAIN</h2>
            <p className="text-[10px] text-gray-500 mt-1">AUTHORITY LEVEL: MAXIMUM</p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-xs text-yellow-500 tracking-widest font-bold">KING MODE</span>
              <button 
                onClick={() => setIsKingMode(!isKingMode)} 
                className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${isKingMode ? 'bg-yellow-500' : 'bg-gray-700'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-black transition-all ${isKingMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </button>
            </div>
          </div>

          <button onClick={() => setActiveTab('PAYMENTS')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'PAYMENTS' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             💳 Payment Approvals
          </button>
          <button onClick={() => setActiveTab('INJECT')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'INJECT' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             ⚡ Direct Injection
          </button>
          <button onClick={() => setActiveTab('BROADCAST')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'BROADCAST' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             📡 Global Broadcast
          </button>
          <button onClick={() => setActiveTab('VOUCHERS')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'VOUCHERS' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             🎟️ Voucher Generator
          </button>
          <button onClick={() => setActiveTab('USERS')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'USERS' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             👥 User Database
          </button>
          <button onClick={() => setActiveTab('UPLOADS')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'UPLOADS' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             📦 Uploads Data
          </button>
          <button onClick={() => setActiveTab('TASKS')} className={`text-left px-4 py-3 text-xs uppercase tracking-widest border rounded-lg transition-all ${activeTab === 'TASKS' ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'bg-black/20 border-purple-500/20 text-gray-400 hover:border-purple-500/50'}`}>
             📋 Task Manager
          </button>

          <button onClick={() => { localStorage.clear(); navigate('/'); }} className="mt-8 text-left px-4 py-3 text-xs uppercase tracking-widest border border-red-500/30 text-red-500 hover:bg-red-500/10 rounded-lg transition-all flex items-center justify-between">
             TERMINATE <PowerOff size={14} />
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 bg-black/40 border border-purple-500/50 rounded-xl p-6 min-h-[600px]">
          
          {/* SECTION A: PAYMENTS */}
          {activeTab === 'PAYMENTS' && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-purple-400 font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <CreditCard size={18} /> PENDING TRANSACTIONS
              </h3>
              
              <div className="flex flex-col gap-4">
                {paymentRequests.filter(r => r.status === 'PENDING').length === 0 ? (
                  <div className="text-center p-8 border border-dashed border-purple-500/30 rounded-lg text-gray-500">
                    NO PENDING REQUESTS
                  </div>
                ) : (
                  paymentRequests.filter(r => r.status === 'PENDING').map(req => (
                    <div key={req.id} className="p-4 border border-purple-500/30 bg-black/50 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-purple-300 mb-1">ID: {req.userId} <span className="bg-purple-900/50 text-purple-200 px-2 py-0.5 rounded ml-2">{req.role}</span></div>
                        <div className="text-lg font-bold text-green-400">+ {req.amount} CREDITS</div>
                        <div className="text-[10px] text-gray-500 mt-1">{new Date(req.timestamp).toLocaleString()}</div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setViewScreenshot(req.screenshot)} className="px-3 py-1.5 bg-blue-900/30 border border-blue-500/50 text-blue-400 hover:bg-blue-900/60 rounded text-xs uppercase tracking-widest flex items-center gap-2">
                          <ImageIcon size={14} /> View
                        </button>
                        <button onClick={() => acceptPaymentRequest(req.id)} className="px-3 py-1.5 bg-green-900/30 border border-green-500/50 text-green-400 hover:bg-green-900/60 rounded text-xs uppercase tracking-widest flex items-center gap-2">
                          <Check size={14} /> Accept
                        </button>
                        <button onClick={() => rejectPaymentRequest(req.id)} className="px-3 py-1.5 bg-red-900/30 border border-red-500/50 text-red-400 hover:bg-red-900/60 rounded text-xs uppercase tracking-widest flex items-center gap-2">
                          <X size={14} /> Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* SECTION B: DIRECT INJECTION */}
          {activeTab === 'INJECT' && (
            <div className="animate-in fade-in duration-300 max-w-md mx-auto mt-10">
              <h3 className="text-yellow-400 font-bold uppercase tracking-[0.2em] mb-6 text-center border-b border-yellow-500/30 pb-4">
                DIRECT CREDIT INJECTION
              </h3>
              <form onSubmit={handleInjectCredits} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">TARGET USER ID</label>
                  <input required value={injectUserId} onChange={e=>setInjectUserId(e.target.value)} type="text" className="w-full bg-black/40 border border-yellow-500/50 focus:border-yellow-400 p-4 text-white text-xs outline-none rounded-lg" placeholder="ASH-..." />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">CREDIT AMOUNT</label>
                  <input required value={injectAmount} onChange={e=>setInjectAmount(e.target.value)} type="number" min="1" className="w-full bg-black/40 border border-yellow-500/50 focus:border-yellow-400 p-4 text-white text-xs outline-none rounded-lg" placeholder="1000" />
                </div>
                <button type="submit" className="w-full py-4 bg-yellow-600/20 border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black rounded-lg text-sm uppercase font-bold tracking-widest transition-all mt-4 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                  INJECT CREDITS
                </button>
              </form>
            </div>
          )}

          {/* SECTION C: BROADCAST */}
          {activeTab === 'BROADCAST' && (
            <div className="animate-in fade-in duration-300 max-w-lg mx-auto mt-10">
              <h3 className="text-cyan-400 font-bold uppercase tracking-[0.2em] mb-6 text-center border-b border-cyan-500/30 pb-4">
                TARGETED BROADCAST SYSTEM
              </h3>
              <form onSubmit={handleBroadcast} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">TARGET AUDIENCE</label>
                  <select value={broadcastTarget} onChange={e=>setBroadcastTarget(e.target.value)} className="w-full bg-black/40 border border-cyan-500/50 focus:border-cyan-400 p-4 text-white text-xs outline-none rounded-lg appearance-none">
                    <option value="All">All Users</option>
                    <option value="Users Only">Standard Users Only</option>
                    <option value="Sellers Only">Sellers Only</option>
                    <option value="Operators Only">Operators Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">MESSAGE BODY</label>
                  <textarea required value={broadcastMsg} onChange={e=>setBroadcastMsg(e.target.value)} className="w-full bg-black/40 border border-cyan-500/50 focus:border-cyan-400 p-4 text-white text-xs outline-none rounded-lg min-h-[120px]" placeholder="Enter critical system alert..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-cyan-600/20 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black rounded-lg text-sm uppercase font-bold tracking-widest transition-all mt-4 shadow-[0_0_15px_rgba(6,182,212,0.2)] flex items-center justify-center gap-2">
                  TRANSMIT BROADCAST <Send size={16} />
                </button>
              </form>
            </div>
          )}

          {/* SECTION D: VOUCHERS */}
          {activeTab === 'VOUCHERS' && (
            <div className="animate-in fade-in duration-300 max-w-lg mx-auto mt-10">
              <h3 className="text-pink-400 font-bold uppercase tracking-[0.2em] mb-6 text-center border-b border-pink-500/30 pb-4">
                TIME-BOMBED VOUCHERS
              </h3>
              <form onSubmit={handleGenerateVoucher} className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">CREDIT VALUE</label>
                    <input required value={voucherValue} onChange={e=>setVoucherValue(e.target.value)} type="number" min="1" className="w-full bg-black/40 border border-pink-500/50 focus:border-pink-400 p-4 text-white text-xs outline-none rounded-lg" placeholder="500" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">MAX USES</label>
                    <input required value={voucherUses} onChange={e=>setVoucherUses(e.target.value)} type="number" min="1" className="w-full bg-black/40 border border-pink-500/50 focus:border-pink-400 p-4 text-white text-xs outline-none rounded-lg" placeholder="30" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-1">LIFESPAN (HOURS)</label>
                  <input required value={voucherHours} onChange={e=>setVoucherHours(e.target.value)} type="number" min="1" className="w-full bg-black/40 border border-pink-500/50 focus:border-pink-400 p-4 text-white text-xs outline-none rounded-lg" placeholder="24" />
                </div>
                <button type="submit" className="w-full py-4 bg-pink-600/20 border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-black rounded-lg text-sm uppercase font-bold tracking-widest transition-all mt-4 shadow-[0_0_15px_rgba(244,114,182,0.2)] flex items-center justify-center gap-2">
                  GENERATE VOUCHER <Gift size={16} />
                </button>
              </form>


              <div className="mt-12 w-full overflow-x-auto border-t border-pink-500/30 pt-8">
                <h3 className="text-pink-400 font-bold uppercase tracking-[0.2em] mb-6 border-b border-pink-500/30 pb-4">
                  ACTIVE VOUCHERS
                </h3>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-pink-500/30 text-pink-500">
                      <th className="p-3">ID</th>
                      <th className="p-3">Code</th>
                      <th className="p-3">Value</th>
                      <th className="p-3">Uses</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vouchers.map(v => (
                      <tr key={v.id} className="border-b border-gray-800 hover:bg-gray-900/50">
                        <td className="p-3">{v.id}</td>
                        <td className="p-3">
                          {isKingMode ? (
                            <input 
                              type="text" 
                              value={v.code || ''}
                              onChange={e => handleUpdateRecord('vouchers', v.id, 'code', e.target.value)}
                              className="w-32 bg-black border border-pink-500/50 p-1 text-white rounded"
                            />
                          ) : v.code}
                        </td>
                        <td className="p-3">
                          {isKingMode ? (
                            <input 
                              type="number" 
                              value={v.value || 0}
                              onChange={e => handleUpdateRecord('vouchers', v.id, 'value', Number(e.target.value))}
                              className="w-20 bg-black border border-pink-500/50 p-1 text-white rounded"
                            />
                          ) : v.value || 0}
                        </td>
                        <td className="p-3">
                          {isKingMode ? (
                            <input 
                              type="number" 
                              value={v.uses || 0}
                              onChange={e => handleUpdateRecord('vouchers', v.id, 'uses', Number(e.target.value))}
                              className="w-20 bg-black border border-pink-500/50 p-1 text-white rounded"
                            />
                          ) : v.uses || 0}
                        </td>
                        <td className="p-3 flex gap-2">
                          <button 
                            onClick={() => handleDeleteRecord('vouchers', v.id)} 
                            className="px-3 py-1 bg-red-500/20 text-red-500 rounded text-xs disabled:opacity-50"
                            disabled={!isKingMode}
                          >
                            DELETE
                          </button>
                        </td>
                      </tr>
                    ))}
                    {vouchers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-4 text-center text-gray-500">No vouchers found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {generatedVoucher && (
                <div className="mt-8 p-6 bg-pink-900/20 border border-pink-500/50 rounded-lg text-center animate-in zoom-in">
                  <div className="text-[10px] text-pink-300 uppercase tracking-widest mb-2">GENERATED CODE</div>
                  <div className="text-2xl font-bold tracking-[0.3em] text-white">{generatedVoucher}</div>
                </div>
              )}
            </div>
          )}


          {/* SECTION G: TASKS */}
          
          {/* SECTION: CATEGORIES */}
          {activeTab === 'CATEGORIES' && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-cyan-400 font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2 border-b border-cyan-500/30 pb-4">
                <Settings size={18} /> CATEGORY MANAGER
              </h3>
              
              <form onSubmit={handleCreateCategory} className="mb-8 p-4 border border-cyan-500/30 bg-black/40 rounded-lg space-y-4">
                <h4 className="text-xs text-cyan-400 uppercase tracking-widest font-bold">Create New Category</h4>
                <div className="flex gap-4">
                  <input required value={newCatName} onChange={e=>setNewCatName(e.target.value)} type="text" placeholder="CATEGORY NAME" className="flex-1 bg-black/50 border border-cyan-500/50 p-2 text-white text-xs outline-none rounded" />
                  <select value={newCatColor} onChange={e=>setNewCatColor(e.target.value)} className="bg-black/50 border border-cyan-500/50 p-2 text-white text-xs outline-none rounded">
                    <option value="from-cyan-400 to-sky-400">Cyan</option>
                    <option value="from-pink-400 to-rose-400">Pink</option>
                    <option value="from-yellow-400 to-amber-400">Yellow</option>
                    <option value="from-green-400 to-emerald-400">Green</option>
                    <option value="from-purple-400 to-fuchsia-400">Purple</option>
                  </select>
                  <button type="submit" className="px-6 bg-cyan-900/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500 hover:text-black rounded text-xs font-bold transition-colors">CREATE</button>
                </div>
              </form>

              <div className="space-y-4">
                {categories.map(cat => (
                  <div key={cat.id} className="p-4 border border-cyan-500/30 bg-black/50 rounded-lg">
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-800">
                      <span className={`text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r ${cat.color}`}>{cat.name}</span>
                      <button onClick={() => deleteCategory(cat.id)} className="text-red-500 hover:text-red-400 text-[10px] font-bold uppercase px-3 py-1 border border-red-500/30 rounded">Delete</button>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="text-[10px] text-gray-500 uppercase">Tags / Sub-filters:</div>
                      <div className="flex flex-wrap gap-2">
                        {cat.tags.map(tag => (
                          <div key={tag} className="flex items-center gap-1 bg-gray-900 border border-gray-700 px-2 py-1 rounded text-[10px] text-gray-300">
                            {tag}
                            <button onClick={() => removeTag(cat.id, tag)} className="text-red-500 hover:text-red-400 ml-1">×</button>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex gap-2 mt-2">
                        <input 
                          type="text" 
                          placeholder="NEW TAG..." 
                          value={tagInputs[cat.id] || ''} 
                          onChange={e => setTagInputs(prev => ({...prev, [cat.id]: e.target.value}))}
                          className="bg-black border border-cyan-500/30 p-1.5 text-white text-[10px] outline-none rounded w-32" 
                        />
                        <button onClick={() => handleAddTag(cat.id)} className="bg-cyan-900/20 text-cyan-400 border border-cyan-500/30 px-3 text-[10px] rounded hover:bg-cyan-500 hover:text-black transition-colors">ADD TAG</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'TASKS' && (

            <div className="animate-in fade-in duration-300 w-full overflow-x-auto">
              <h3 className="text-cyan-400 font-bold uppercase tracking-[0.2em] mb-6 border-b border-cyan-500/30 pb-4">
                WEB TASKS MANAGER
              </h3>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-cyan-500/30 text-cyan-500">
                    <th className="p-3">ID</th>
                    <th className="p-3">Title</th>
                    <th className="p-3">Reward</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(t => (
                    <tr key={t.id} className="border-b border-gray-800 hover:bg-gray-900/50">
                      <td className="p-3">{t.id}</td>
                      <td className="p-3">
                        {isKingMode ? (
                          <input 
                            type="text" 
                            value={t.title || ''}
                            onChange={e => handleUpdateRecord('tasks', t.id, 'title', e.target.value)}
                            className="w-full bg-black border border-cyan-500/50 p-1 text-white rounded"
                          />
                        ) : t.title}
                      </td>
                      <td className="p-3">
                        {isKingMode ? (
                          <input 
                            type="number" 
                            value={t.reward || 0}
                            onChange={e => handleUpdateRecord('tasks', t.id, 'reward', Number(e.target.value))}
                            className="w-20 bg-black border border-cyan-500/50 p-1 text-white rounded"
                          />
                        ) : t.reward || 0}
                      </td>
                      <td className="p-3 flex gap-2">
                        <button 
                          onClick={() => handleDeleteRecord('tasks', t.id)} 
                          className="px-3 py-1 bg-red-500/20 text-red-500 rounded text-xs disabled:opacity-50"
                          disabled={!isKingMode}
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))}
                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-4 text-center text-gray-500">No tasks found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}


          {/* SECTION E: USERS DATABASE */}
          {activeTab === 'USERS' && (
            <div className="animate-in fade-in duration-300 w-full overflow-x-auto">
              <h3 className="text-cyan-400 font-bold uppercase tracking-[0.2em] mb-6 border-b border-cyan-500/30 pb-4">
                USER DATABASE
              </h3>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-cyan-500/30 text-cyan-500">
                    <th className="p-3">ID</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Credits</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-b border-gray-800 hover:bg-gray-900/50">
                      <td className="p-3">{u.id}</td>
                      <td className="p-3">{u.email}</td>
                      <td className="p-3">
                        {isKingMode ? (
                          <select 
                            value={u.role || 'user'} 
                            onChange={e => handleUpdateRecord('users', u.id, 'role', e.target.value)}
                            className="bg-black border border-cyan-500/50 p-1 text-white rounded"
                          >
                            <option value="user">USER</option>
                            <option value="operator">OPERATOR</option>
                            <option value="seller">SELLER</option>
                          </select>
                        ) : u.role || 'user'}
                      </td>
                      <td className="p-3">
                        {isKingMode ? (
                          <input 
                            type="number" 
                            value={u.credits || 0}
                            onChange={e => handleUpdateRecord('users', u.id, 'credits', Number(e.target.value))}
                            className="w-20 bg-black border border-cyan-500/50 p-1 text-white rounded"
                          />
                        ) : u.credits || 0}
                      </td>
                      <td className="p-3 flex gap-2">
                        <button 
                          onClick={() => handleUpdateRecord('users', u.id, 'isBanned', !u.isBanned)} 
                          className={`px-3 py-1 rounded text-xs ${u.isBanned ? 'bg-green-500/20 text-green-500' : 'bg-orange-500/20 text-orange-500'}`}
                          disabled={!isKingMode}
                        >
                          {u.isBanned ? 'UNBAN' : 'BAN'}
                        </button>
                        <button 
                          onClick={() => handleDeleteRecord('users', u.id)} 
                          className="px-3 py-1 bg-red-500/20 text-red-500 rounded text-xs disabled:opacity-50"
                          disabled={!isKingMode}
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-gray-500">No users found (Database empty/offline)</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* SECTION F: UPLOADS DATABASE */}
          {activeTab === 'UPLOADS' && (
            <div className="animate-in fade-in duration-300 w-full overflow-x-auto">
              <h3 className="text-cyan-400 font-bold uppercase tracking-[0.2em] mb-6 border-b border-cyan-500/30 pb-4">
                UPLOADS DATABASE
              </h3>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-cyan-500/30 text-cyan-500">
                    <th className="p-3">ID</th>
                    <th className="p-3">Title</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {uploads.map(u => (
                    <tr key={u.id} className="border-b border-gray-800 hover:bg-gray-900/50">
                      <td className="p-3">{u.id}</td>
                      <td className="p-3">
                        {isKingMode ? (
                          <input 
                            type="text" 
                            value={u.title || ''}
                            onChange={e => handleUpdateRecord('uploads', u.id, 'title', e.target.value)}
                            className="w-full bg-black border border-cyan-500/50 p-1 text-white rounded"
                          />
                        ) : u.title}
                      </td>
                      <td className="p-3">{u.category}</td>
                      <td className="p-3">
                        {isKingMode ? (
                          <input 
                            type="number" 
                            value={u.price || 0}
                            onChange={e => handleUpdateRecord('uploads', u.id, 'price', Number(e.target.value))}
                            className="w-20 bg-black border border-cyan-500/50 p-1 text-white rounded"
                          />
                        ) : u.price || 0}
                      </td>
                      <td className="p-3 flex gap-2">
                        <button 
                          onClick={() => handleDeleteRecord('uploads', u.id)} 
                          className="px-3 py-1 bg-red-500/20 text-red-500 rounded text-xs disabled:opacity-50"
                          disabled={!isKingMode}
                        >
                          DELETE
                        </button>
                      </td>
                    </tr>
                  ))}
                  {uploads.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-gray-500">No uploads found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>

      {/* Screenshot Modal */}
      {viewScreenshot && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4">
          <button onClick={() => setViewScreenshot(null)} className="absolute top-6 right-6 text-white hover:text-red-500"><X size={32} /></button>
          <img src={viewScreenshot} alt="Payment Proof" className="max-w-full max-h-[80vh] object-contain border border-purple-500/50 rounded" />
          <div className="mt-4 text-purple-300 uppercase tracking-widest text-sm">TRANSACTION PROOF</div>
        </div>
      )}
    </div>
  );
};
