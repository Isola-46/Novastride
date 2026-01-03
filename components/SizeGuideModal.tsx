
import React from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sizes = [
    { us: '6', uk: '5.5', eu: '38.5', cm: '24' },
    { us: '7', uk: '6', eu: '40', cm: '25' },
    { us: '8', uk: '7', eu: '41', cm: '26' },
    { us: '9', uk: '8', eu: '42.5', cm: '27' },
    { us: '10', uk: '9', eu: '44', cm: '28' },
    { us: '11', uk: '10', eu: '45', cm: '29' },
    { us: '12', uk: '11', eu: '46', cm: '30' },
  ];

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-[#1A1A1D] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-300">
        <div className="p-8 md:p-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Ruler className="text-[#A3FF00]" size={24} />
              <h2 className="text-2xl font-black uppercase italic tracking-tight text-white">Size Guide</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-xs font-bold uppercase tracking-widest text-white/40">
                  <th className="py-4">US Size</th>
                  <th className="py-4">UK Size</th>
                  <th className="py-4">EU Size</th>
                  <th className="py-4">Foot Length (CM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {sizes.map((s, i) => (
                  <tr key={i} className="text-white hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 font-bold">{s.us}</td>
                    <td className="py-4 text-white/60">{s.uk}</td>
                    <td className="py-4 text-white/60">{s.eu}</td>
                    <td className="py-4 text-[#A3FF00] font-medium">{s.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/5">
            <h4 className="font-bold text-white mb-2">How to measure:</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              Place your heel against a wall on a piece of paper. Mark the longest part of your foot and measure the distance in CM. Add 0.5cm for optimal breathing space.
            </p>
          </div>

          <button 
            onClick={onClose}
            className="w-full mt-8 bg-white text-black py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#A3FF00] transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
