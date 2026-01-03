
import React, { useState } from 'react';
import { X, Search as SearchIcon, ShoppingBag } from 'lucide-react';
import { FEATURED_PRODUCTS } from '../constants';
import { Product } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose, onAddToCart }) => {
  const [query, setQuery] = useState('');

  const filteredProducts = query 
    ? FEATURED_PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#0B0B0D]/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="container mx-auto px-6 pt-32 h-full flex flex-col">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
        >
          <X size={32} />
        </button>

        <div className="max-w-3xl mx-auto w-full">
          <div className="relative flex items-center border-b-2 border-white/10 focus-within:border-[#A3FF00] transition-colors">
            <SearchIcon className="text-white/30 mr-4" size={28} />
            <input 
              autoFocus
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sneakers, collections..." 
              className="bg-transparent border-none outline-none text-3xl font-bold py-4 w-full text-white placeholder:text-white/10"
            />
          </div>

          <div className="mt-12 overflow-y-auto max-h-[60vh] pr-4 custom-scrollbar">
            {query && filteredProducts.length === 0 && (
              <p className="text-white/40 text-lg">No results found for "{query}"</p>
            )}
            
            {filteredProducts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                    <img src={product.image} alt={product.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-white group-hover:text-[#A3FF00]">{product.name}</h4>
                      <p className="text-sm text-white/40">{product.price}</p>
                    </div>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="bg-white text-black p-2 rounded-full hover:bg-[#A3FF00] transition-all"
                    >
                      <ShoppingBag size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {!query && (
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6">Popular Searches</h5>
                <div className="flex flex-wrap gap-3">
                  {['Flex Runner', 'Neon Velocity', 'Midnight', 'Women', 'Men'].map(tag => (
                    <button 
                      key={tag} 
                      onClick={() => setQuery(tag)}
                      className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-[#FF6B00] hover:border-[#FF6B00] hover:text-white transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
