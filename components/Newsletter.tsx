
import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, CheckCircle2, X } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate API call
    setIsSubscribed(true);
    setShowNotification(true);
    setEmail('');
    
    // Auto-hide notification after 5 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Success Notification Pop-up */}
      {showNotification && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] w-[90%] max-w-md animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-[#A3FF00] text-black p-4 md:p-6 rounded-2xl shadow-[0_20px_50px_rgba(163,255,0,0.3)] flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-black/10 p-2 rounded-full">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="font-black uppercase text-sm tracking-tight">Welcome to the Club!</h4>
                <p className="text-xs font-bold opacity-70">Check your inbox for your 10% discount.</p>
              </div>
            </div>
            <button 
              onClick={() => setShowNotification(false)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 mb-8">
          <Mail className="text-[#A3FF00]" size={32} />
        </div>
        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-white uppercase italic">Join the Sneaker Club</h2>
        <p className="text-white/50 text-lg md:text-xl max-w-xl mx-auto mb-12">
          Get exclusive access to limited drops, high-voltage discounts, and early access events.
        </p>

        {isSubscribed ? (
          <div className="max-w-xl mx-auto p-8 rounded-[2.5rem] bg-white/5 border border-[#A3FF00]/20 animate-in fade-in zoom-in duration-500">
            <CheckCircle2 size={48} className="text-[#A3FF00] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">You're on the list!</h3>
            <p className="text-white/40">Watch your inbox for the latest drops and your welcome gift.</p>
          </div>
        ) : (
          <form 
            className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4 sm:gap-0 sm:relative group" 
            onSubmit={handleSubmit}
          >
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address" 
              className="w-full bg-[#1A1A1D] border border-white/10 rounded-full py-4 md:py-5 px-6 md:px-8 outline-none focus:border-[#A3FF00] transition-all text-base md:text-lg text-white placeholder:text-white/20"
            />
            <button 
              type="submit"
              className="sm:absolute sm:right-2 sm:top-2 sm:bottom-2 bg-white text-black hover:bg-[#A3FF00] px-6 md:px-8 py-4 sm:py-0 rounded-full font-black text-sm md:text-base transition-all flex items-center justify-center group/btn shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-95 whitespace-nowrap"
            >
              Subscribe Now
              <ArrowRight size={20} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </form>
        )}
        
        <p className="mt-8 text-[10px] md:text-xs text-white/30 uppercase tracking-[0.2em] font-bold">
          Secure. Private. No Spam. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
