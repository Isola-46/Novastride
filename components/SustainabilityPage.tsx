
import React from 'react';
import { Leaf, Recycle, Wind, Droplets } from 'lucide-react';

const SustainabilityPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter uppercase italic text-white text-center">Striding for <br /><span className="text-[#A3FF00]">Tomorrow</span></h1>
          <p className="text-xl text-white/50 text-center mb-20">
            NovaStride is committed to reducing our carbon footprint without sacrificing an ounce of performance. We believe the future of fashion is regenerative.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="p-10 bg-white/5 border border-white/5 rounded-[2.5rem]">
              <div className="w-16 h-16 bg-[#A3FF00]/10 rounded-2xl flex items-center justify-center text-[#A3FF00] mb-8">
                <Recycle size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Recycled Materials</h3>
              <p className="text-white/40 leading-relaxed">
                80% of our mesh uppers are woven from ocean-bound plastics. By 2026, we aim for 100% recycled polyester across all models.
              </p>
            </div>
            <div className="p-10 bg-white/5 border border-white/5 rounded-[2.5rem]">
              <div className="w-16 h-16 bg-[#FF6B00]/10 rounded-2xl flex items-center justify-center text-[#FF6B00] mb-8">
                <Wind size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Carbon Neutral Shipping</h3>
              <p className="text-white/40 leading-relaxed">
                We offset the carbon emissions of every delivery through verified reforestation projects in the Amazon and Niger Delta.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1A1A1D] to-black p-12 rounded-[3rem] border border-white/10 mb-20">
            <h2 className="text-3xl font-black mb-8 uppercase italic">Our 2030 Pledge</h2>
            <div className="space-y-8">
              {[
                { icon: <Leaf />, title: "Zero Waste Manufacturing", desc: "Implementing a circular lifecycle where old sneakers are returned and repurposed." },
                { icon: <Droplets />, title: "Water Preservation", desc: "Using dry-dye technology that saves 150 liters of water per pair produced." }
              ].map((pledge, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="text-[#A3FF00] mt-1">{pledge.icon}</div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">{pledge.title}</h4>
                    <p className="text-white/40">{pledge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityPage;
