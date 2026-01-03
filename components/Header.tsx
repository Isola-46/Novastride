
import React, { useState } from 'react';
import { Search, Heart, ShoppingCart, Menu, X } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  isScrolled: boolean;
  cartCount: number;
  wishlistCount: number;
  onViewChange: (view: ViewState) => void;
  onSearchClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ isScrolled, cartCount, wishlistCount, onViewChange, onSearchClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'New Arrivals', view: 'home' as ViewState },
    { label: 'Men', view: 'men' as ViewState },
    { label: 'Women', view: 'women' as ViewState },
    { label: 'Collections', view: 'collections' as ViewState },
    { label: 'About', view: 'about' as ViewState }
  ];

  const handleNavClick = (view: ViewState) => {
    onViewChange(view);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0B0B0D]/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-8 h-8 bg-[#FF6B00] rounded-sm rotate-12 flex items-center justify-center">
              <span className="text-black font-black text-xl -rotate-12">N</span>
            </div>
            <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic text-white">NovaStride</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button 
                key={item.label} 
                onClick={() => handleNavClick(item.view)}
                className="text-sm font-medium text-white/70 hover:text-[#A3FF00] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Icons & CTA */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <div className="flex items-center space-x-4">
              <button onClick={onSearchClick} className="text-white/80 hover:text-white transition-colors">
                <Search size={20} />
              </button>
              <button 
                onClick={() => handleNavClick('wishlist')}
                className="text-white/80 hover:text-white transition-colors relative"
              >
                <Heart size={20} className={wishlistCount > 0 ? "fill-[#FF6B00] text-[#FF6B00]" : ""} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FF6B00] rounded-full"></span>
                )}
              </button>
              <button 
                onClick={() => handleNavClick('checkout')}
                className="text-white/80 hover:text-white transition-colors relative"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#A3FF00] text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
            <button 
              onClick={() => handleNavClick('checkout')}
              className="hidden sm:block bg-white text-black px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold hover:bg-[#A3FF00] transition-all transform hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              Checkout
            </button>
            
            {/* Hamburger Menu Toggle */}
            <button 
              className="lg:hidden text-white p-2 hover:bg-white/5 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[40] bg-[#0B0B0D] lg:hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full pt-28 px-8">
          <div className="space-y-6">
            {navItems.map((item, index) => (
              <button 
                key={item.label} 
                onClick={() => handleNavClick(item.view)}
                className={`block w-full text-left text-4xl font-black uppercase italic tracking-tighter transition-all duration-300 delay-[${index * 100}ms] ${
                  isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                } hover:text-[#A3FF00]`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto mb-12 space-y-8">
            <div className="h-px bg-white/10 w-full"></div>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleNavClick('checkout')}
                className="bg-[#FF6B00] text-white py-4 rounded-2xl font-black uppercase italic tracking-tight"
              >
                Checkout
              </button>
              <button 
                onClick={() => handleNavClick('wishlist')}
                className="bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black uppercase italic tracking-tight"
              >
                Wishlist
              </button>
            </div>
            <p className="text-center text-white/30 text-xs font-bold uppercase tracking-widest">
              © 2024 NovaStride Footwear
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
