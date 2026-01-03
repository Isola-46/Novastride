
import React from 'react';
import { ShieldCheck, Zap, Activity, Repeat } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <Activity className="text-[#FF6B00]" size={32} />,
      title: "Engineered Comfort",
      desc: "Anatomical insoles designed for long wear and maximum arch support."
    },
    {
      icon: <ShieldCheck className="text-[#A3FF00]" size={32} />,
      title: "Premium Materials",
      desc: "Breathable mesh & genuine leather build that adapts to your foot shape."
    },
    {
      icon: <Zap className="text-[#FF6B00]" size={32} />,
      title: "Street-Ready Design",
      desc: "Modern silhouette that elevates any outfit, from casual to chic."
    },
    {
      icon: <Repeat className="text-[#A3FF00]" size={32} />,
      title: "Durable & Lightweight",
      desc: "High-grade rubber outsoles built for movement without compromise."
    }
  ];

  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, i) => (
            <div key={i} className="group p-8 rounded-3xl bg-black/40 border border-white/5 hover:border-[#FF6B00]/30 transition-all">
              <div className="mb-6 transform group-hover:scale-110 group-hover:-rotate-6 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
