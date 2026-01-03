
import React from 'react';
import { Globe, Shield, Users, Zap } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tighter italic text-white">THE <br />NOVA<br />STRIDE.</h1>
            <p className="text-xl text-white/60 mb-8 leading-relaxed">
              We didn't just set out to make shoes. We set out to redefine human movement. 
              NovaStride combines futuristic aesthetics with anatomical science to create the 
              ultimate bridge between performance and street style.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-black text-[#A3FF00] mb-2">20k+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Active Strickers</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-[#FF6B00] mb-2">12</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Global Design Awards</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF6B00] to-[#A3FF00] rounded-[3rem] opacity-20 blur-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1200" 
              alt="Design Process"
              className="relative rounded-[2.5rem] border border-white/10 w-full h-[600px] object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: <Globe />, title: "Eco-Conscious", desc: "Recycled mesh and sustainable sourcing." },
            { icon: <Shield />, title: "Built to Last", desc: "High-grade materials tested for durability." },
            { icon: <Users />, title: "Community First", desc: "Designed for the urban movement." },
            { icon: <Zap />, title: "Peak Tech", desc: "Anatomical insoles for max energy return." }
          ].map((item, i) => (
            <div key={i} className="p-10 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 transition-all group">
              <div className="mb-6 text-[#A3FF00] group-hover:scale-110 transition-transform">
                {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
