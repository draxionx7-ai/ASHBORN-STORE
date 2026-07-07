import React, { useState } from 'react';
import { GlitchTitle } from '../components/GlitchTitle';
import { useAuthStore } from '../store/authStore';
import { MessageSquare, Send, Phone, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockServices = [
  { id: 1, title: 'Instagram Followers (10k)', price: 1500, seller: 'BoostKing', thumb: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&q=80', description: 'High quality non-drop followers. Delivery in 24 hours.' },
  { id: 2, title: 'Premium Likes Package', price: 500, seller: 'SocialMax', thumb: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500&q=80', description: 'Real engagement from active accounts.' },
  { id: 3, title: 'Custom Comments', price: 300, seller: 'EngagementPro', thumb: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=500&q=80', description: 'Contextual comments from verified-looking accounts.' },
];

export const Services: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <header className="flex flex-col gap-4 pt-10">
        <GlitchTitle text="SERVICES" className="text-3xl md:text-5xl" />
        <div className="text-gray-500 text-xs font-mono">SOCIAL MEDIA & BOOSTING SERVICES.</div>
        
        <div className="relative border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex items-center p-6 mt-4 rounded-xl overflow-hidden">
          <Search size={16} className="text-gray-500 ml-2" />
          <input type="text" placeholder="QUERY SERVICES..." className="w-full bg-[#f8f9fa] dark:bg-[#050508] border border-cyan-300 dark:border-purple-900/50 text-gray-900 dark:text-purple-100 rounded p-3 focus:outline-none focus:border-cyan-500 dark:focus:border-purple-400" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono">
        {mockServices.map(service => (
          <div key={service.id} className="border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] bg-[#0a0a0e]/90 backdrop-blur-md flex flex-col group overflow-hidden">
             <div className="h-40 overflow-hidden relative border-b border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)]">
               <div className="absolute inset-0 bg-[#0a0a0e]/90 backdrop-blur-md/50 group-hover:bg-[#0a0a0e]/90 backdrop-blur-md transition-colors z-10"></div>
               <img src={service.thumb} alt={service.title} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all ease-out duration-500 scale-100 group-hover:scale-105" />
               <div className="absolute top-6 right-2 bg-cyan-950/80 border border-cyan-500/40 dark:border-purple-500/40 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] text-cyan-500 dark:text-purple-500 text-[10px] px-2 py-1 font-bold z-20">
                 {service.price} POINTS
               </div>
             </div>
             
             <div className="p-4 flex flex-col flex-1">
               <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-1">{service.title}</h3>
               <p className="text-[10px] text-gray-500 uppercase">SELLER: <Link to={`/user/${service.seller}`} className="text-cyan-500 dark:text-purple-500 hover:underline">{service.seller}</Link></p>
               <p className="text-xs text-gray-400 mt-2 line-clamp-2">{service.description}</p>
               
               <div className="mt-auto pt-4 flex flex-col gap-2">
                 <div className="text-[9px] text-gray-600 uppercase tracking-widest text-center mb-1">Contact Seller To Buy</div>
                 <div className="flex gap-2">
                   <button onClick={() => alert('Opening Live Chat...')} className="flex-1 bg-cyan-950/30 border border-cyan-500/40 dark:border-purple-500/40 text-cyan-500 dark:text-purple-500 hover:bg-cyan-900/50 hover:text-cyan-500 dark:text-purple-500 py-2 flex items-center justify-center gap-1 transition-colors" title="Live Chat (Web)">
                     <MessageSquare size={12} /> <span className="text-[9px] uppercase">Chat</span>
                   </button>
                   <button onClick={() => alert('Opening Telegram...')} className="flex-1 bg-blue-950/30 border border-blue-900/50 text-blue-500 hover:bg-blue-900/50 hover:text-blue-300 py-2 flex items-center justify-center gap-1 transition-colors" title="Telegram">
                     <Send size={12} /> <span className="text-[9px] uppercase">TG</span>
                   </button>
                   <button onClick={() => alert('Opening WhatsApp...')} className="flex-1 bg-green-950/30 border border-green-900/50 text-green-500 hover:bg-green-900/50 hover:text-green-300 py-2 flex items-center justify-center gap-1 transition-colors" title="WhatsApp">
                     <Phone size={12} /> <span className="text-[9px] uppercase">WA</span>
                   </button>
                 </div>
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
