
import React from 'react';
import { ShieldCheck, Lock, EyeOff } from 'lucide-react';

const PrivacyPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter uppercase italic text-white">Privacy Policy</h1>
          
          <div className="space-y-12">
            <section className="p-8 bg-white/5 border border-white/5 rounded-3xl">
              <div className="flex items-center space-x-4 mb-6">
                <ShieldCheck className="text-[#A3FF00]" size={28} />
                <h2 className="text-xl font-bold text-white uppercase tracking-tight">Data Protection</h2>
              </div>
              <p className="text-white/50 leading-relaxed">
                Your privacy is paramount. At NovaStride, we collect only the necessary information to process your orders and provide a personalized shopping experience. We never sell your data to third parties.
              </p>
            </section>

            <section className="space-y-6">
              <h3 className="text-2xl font-bold text-white italic">What we collect</h3>
              <ul className="list-disc list-inside text-white/40 space-y-3">
                <li>Name and contact details for delivery.</li>
                <li>Payment identifiers (encrypted and handled securely by Paystack).</li>
                <li>Browsing behavior to improve site performance and search results.</li>
                <li>Email address for the Sneaker Club (only with your consent).</li>
              </ul>
            </section>

            <section className="space-y-6">
              <h3 className="text-2xl font-bold text-white italic">How we use it</h3>
              <p className="text-white/40 leading-relaxed">
                We use your data to facilitate lightning-fast shipping, prevent fraudulent transactions, and keep you updated on the latest drops. We use cookies to remember your cart and wishlist across sessions.
              </p>
            </section>

            <section className="p-8 border border-[#FF6B00]/20 rounded-3xl bg-black/40">
              <div className="flex items-center space-x-4 mb-6">
                <Lock className="text-[#FF6B00]" size={28} />
                <h2 className="text-xl font-bold text-white uppercase tracking-tight">Your Rights</h2>
              </div>
              <p className="text-white/50 leading-relaxed mb-6">
                You have the right to access, correct, or delete your personal information at any time. Simply log in to your dashboard or contact our privacy officer.
              </p>
              <button className="text-xs font-black uppercase tracking-widest text-[#FF6B00] hover:text-white transition-colors">
                Request Data Deletion
              </button>
            </section>
          </div>
          
          <p className="mt-20 text-xs text-white/20 text-center uppercase tracking-widest">
            Last updated: October 2024 • NovaStride Global Privacy Standards
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
