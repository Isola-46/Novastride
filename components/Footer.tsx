
import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';
import { ViewState } from '../types';

interface FooterProps {
  onViewChange: (view: ViewState) => void;
  onOpenSizeGuide: () => void;
}

const Footer: React.FC<FooterProps> = ({ onViewChange, onOpenSizeGuide }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div 
              className="flex items-center space-x-2 mb-6 cursor-pointer"
              onClick={() => onViewChange('home')}
            >
              <div className="w-8 h-8 bg-[#FF6B00] rounded-sm rotate-12 flex items-center justify-center">
                <span className="text-black font-black text-xl -rotate-12">N</span>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic text-white">NovaStride</span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8 max-w-xs">
              Unleash your fierce style with premium engineering. Redefining street performance since 2024.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-[#A3FF00] hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-[#A3FF00] hover:text-black transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 text-white flex items-center justify-center hover:bg-[#A3FF00] hover:text-black transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {[
            {
              title: "Shop",
              links: [
                { label: "New Arrivals", action: () => onViewChange('home') },
                { label: "Men's Collection", action: () => onViewChange('men') },
                { label: "Women's Collection", action: () => onViewChange('women') },
                { label: "Exclusive Drops", action: () => onViewChange('collections') }
              ]
            },
            {
              title: "Support",
              links: [
                { label: "Size Guide", action: onOpenSizeGuide },
                { label: "Returns & Exchanges", action: () => onViewChange('returns') },
                { label: "Contact Us", action: () => onViewChange('contact') }
              ]
            },
            {
              title: "Company",
              links: [
                { label: "About NovaStride", action: () => onViewChange('about') },
                { label: "Sustainability", action: () => onViewChange('sustainability') },
                { label: "Privacy Policy", action: () => onViewChange('privacy') }
              ]
            }
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-lg font-bold mb-6 text-white">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button 
                      onClick={link.action}
                      className="text-white/40 hover:text-[#A3FF00] transition-colors flex items-center group text-left"
                    >
                      {link.label}
                      <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-sm">
            © {currentYear} NovaStride Performance Footwear. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
            <span className="text-[10px] font-black tracking-widest text-white border border-white/20 px-2 py-1 rounded">PAYSTACK</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
