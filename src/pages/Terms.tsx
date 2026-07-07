import React from 'react';
import { Shield } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 animate-fade-in font-sans">
      <div className="flex items-center gap-3 mb-8">
        <Shield size={32} className="text-cyan-500 dark:text-purple-500" />
        <h1 className="text-3xl font-bold font-mono tracking-widest uppercase">ASHBORN LEGAL PROTOCOL</h1>
      </div>

      <div className="bg-[#0a0a0e]/90 backdrop-blur-md border border-cyan-500/40 dark:border-purple-500/40 rounded-xl p-8 interactive-box shadow-[0_0_15px_rgba(0,0,0,0.1)] space-y-8">
        <section>
          <h2 className="text-xl font-bold text-cyan-500 dark:text-purple-500 mb-4 uppercase tracking-widest">1. Service Usage</h2>
          <div className="text-slate-300 space-y-2 leading-relaxed">
            <p>Access to the ASHBORN platform is a privilege, not a right. Users must interact with the terminal and marketplace using standard operational procedures.</p>
            <p>Any attempt to bypass security, inject unauthorized prompts into BERU, or exploit the platform will result in an immediate and permanent IP ban.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-cyan-500 dark:text-purple-500 mb-4 uppercase tracking-widest">2. Account Conduct</h2>
          <div className="text-slate-300 space-y-2 leading-relaxed">
            <p>Users are responsible for maintaining the confidentiality of their credentials and session tokens.</p>
            <p>Sharing accounts or exploiting the referral system with automated bots is strictly prohibited. The King oversees all node activities.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-cyan-500 dark:text-purple-500 mb-4 uppercase tracking-widest">3. Payment Policy</h2>
          <div className="text-slate-300 space-y-2 leading-relaxed">
            <p>All transactions within the ASHBORN marketplace are final. Digital assets, API keys, and encrypted files are delivered instantly.</p>
            <p>No refunds will be issued once a transaction is verified on the network unless authorized directly by the King.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-cyan-500 dark:text-purple-500 mb-4 uppercase tracking-widest">4. Liability</h2>
          <div className="text-slate-300 space-y-2 leading-relaxed">
            <p>The ASHBORN network provides access to high-tier tools and APIs "as is". We are not responsible for how you utilize these assets in your own infrastructure.</p>
            <p>By engaging with the platform, you accept full responsibility for your actions and the security of your own endpoints.</p>
          </div>
        </section>
      </div>
    </div>
  );
};
