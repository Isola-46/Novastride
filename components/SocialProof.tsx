
import React from 'react';
import { Star } from 'lucide-react';

const SocialProof: React.FC = () => {
  const brands = [
    { name: 'NIKE', opacity: 'opacity-40' },
    { name: 'ADIDAS', opacity: 'opacity-60' },
    { name: 'PUMA', opacity: 'opacity-50' },
    { name: 'PRADA', opacity: 'opacity-30' },
    { name: 'VANS', opacity: 'opacity-40' }
  ];

  return (
    <section className="py-12 bg-white/[0.02] border-y border-white/5">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center lg:items-start">
          <div className="flex items-center space-x-1 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={16} className="fill-[#A3FF00] text-[#A3FF00]" />
            ))}
            <span className="ml-2 font-bold text-white">4.8/5</span>
          </div>
          <p className="text-xs font-medium text-white/40 uppercase tracking-widest">
            Trusted by 2,000+ happy customers
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {brands.map((brand) => (
            <span 
              key={brand.name} 
              className={`text-2xl lg:text-3xl font-black tracking-tighter text-white ${brand.opacity} grayscale hover:grayscale-0 transition-all cursor-default`}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
