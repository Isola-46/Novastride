
import React from 'react';
import { Timer } from 'lucide-react';

interface LimitedOfferProps {
  onClaim: () => void;
}

const LimitedOffer: React.FC<LimitedOfferProps> = ({ onClaim }) => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#1A1A1D] to-black border border-white/10 p-12 md:p-20 flex flex-col md:flex-row items-center justify-between group">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#FF6B00]/20 rounded-full blur-[100px] group-hover:bg-[#FF6B00]/30 transition-all duration-700"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#A3FF00]/10 rounded-full blur-[100px]"></div>

          <div className="relative z-10 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center space-x-2 text-[#FF6B00] font-bold text-sm uppercase tracking-widest mb-4">
              <Timer size={18} />
              <span>Limited Time Offer</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-white">
              Get 10% OFF <br />
              <span className="text-white/60">Your First Order</span>
            </h2>
            <p className="text-white/50 mb-8 text-lg">
              Join our exclusive club and be the first to know about drops and secret sales.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onClaim}
                className="bg-white text-black px-12 py-4 rounded-full font-black text-lg hover:bg-[#A3FF00] transition-colors w-full sm:w-auto shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
              >
                Claim Discount
              </button>
              <div className="text-xs uppercase tracking-widest font-bold text-white/30">
                Offer ends soon • While stock lasts
              </div>
            </div>
          </div>

          <div className="relative mt-12 md:mt-0 z-10">
            <img 
              src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600" 
              alt="Promo Product"
              className="w-full max-w-xs h-auto rotate-[25deg] drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LimitedOffer;
