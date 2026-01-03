
import React from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow, onExplore }) => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-hero">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content Side */}
        <div className="z-10 order-2 lg:order-1">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-6">
            <span className="flex h-2 w-2 rounded-full bg-[#A3FF00] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-white/80">New Season Drop</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight text-white">
            Premium Casual <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#A3FF00]">
              Sneakers Built
            </span> <br />
            for Excellence.
          </h1>
          
          <p className="text-xl text-white/60 mb-8 max-w-lg leading-relaxed">
            Lightweight. Breathable. Engineered for everyday movement and peak performance.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {[
              "Genuine Leather",
              "Anatomical Insole",
              "Elastic Laces",
              "All-Day Comfort"
            ].map((bullet) => (
              <div key={bullet} className="flex items-center space-x-2">
                <CheckCircle2 size={18} className="text-[#A3FF00]" />
                <span className="text-sm font-medium text-white/80">{bullet}</span>
              </div>
            ))}
          </div>

          <div className="mb-10">
            <p className="text-xs uppercase tracking-widest font-bold text-white/40 mb-3">Sizes Available</p>
            <div className="flex flex-wrap gap-2">
              {['36', '37', '38', '39', '40', '41'].map(size => (
                <div key={size} className="w-10 h-10 border border-white/10 flex items-center justify-center rounded-lg text-sm font-medium hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors cursor-pointer text-white">
                  {size}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onShopNow}
              className="w-full sm:w-auto bg-[#FF6B00] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-all flex items-center justify-center group"
            >
              Shop Now
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onExplore}
              className="w-full sm:w-auto bg-transparent border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-all"
            >
              Explore Collection
            </button>
          </div>
        </div>

        {/* Visual Side */}
        <div className="relative order-1 lg:order-2 flex justify-center items-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#FF6B00]/10 to-transparent rounded-full blur-[120px] pointer-events-none"></div>
          <div className="relative z-10 animate-float">
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=100&w=1200" 
              alt="Premium Sneaker" 
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(255,107,0,0.3)] transform -rotate-12 transition-transform duration-700 hover:rotate-0 cursor-pointer"
            />
          </div>
          <div className="absolute top-0 right-0 z-20 w-32 h-32 bg-white/5 backdrop-blur-lg border border-white/10 rounded-full flex flex-col items-center justify-center -rotate-12">
            <span className="text-xs font-bold text-[#A3FF00]">FROM</span>
            <span className="text-2xl font-black text-white">₦59K</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
