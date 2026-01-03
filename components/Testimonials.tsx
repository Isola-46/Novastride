
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white/[0.01]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4 tracking-tight">Voices of NovaStride</h2>
          <p className="text-white/60 max-w-md mx-auto">See why thousands of sneakerheads trust us for their daily comfort and style.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-10 rounded-3xl bg-black border border-white/5 relative group hover:border-[#A3FF00]/20 transition-all">
              <Quote className="absolute top-8 right-8 text-white/10 group-hover:text-[#A3FF00]/10" size={40} />
              
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className={`${i < Math.floor(t.rating) ? 'fill-[#A3FF00] text-[#A3FF00]' : 'text-white/20'}`} 
                  />
                ))}
              </div>
              
              <p className="text-lg italic text-white/80 leading-relaxed mb-8">
                "{t.text}"
              </p>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#FF6B00] to-[#A3FF00] flex items-center justify-center font-bold text-black">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-xs text-white/40 uppercase tracking-widest">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
