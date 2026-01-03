
import React from 'react';
import { Product } from '../types';
import { Heart, ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';

interface WishlistPageProps {
  items: Product[];
  onAddToCart: (p: Product) => void;
  onRemove: (p: Product) => void;
  onBack: () => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ items, onAddToCart, onRemove, onBack }) => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-white/40 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Continue Shopping</span>
        </button>

        <h1 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter uppercase italic text-white">My Wishlist</h1>

        {items.length === 0 ? (
          <div className="py-20 text-center bg-white/5 border border-white/5 rounded-[3rem]">
            <Heart size={48} className="mx-auto text-white/10 mb-6" />
            <p className="text-2xl font-bold italic text-white/30 mb-8">Your heart is still empty.</p>
            <button 
              onClick={onBack}
              className="bg-[#FF6B00] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-all"
            >
              Discover Sneakers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#1A1A1D] border border-white/5">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <button 
                      onClick={() => onRemove(product)}
                      className="w-10 h-10 bg-black/40 backdrop-blur-md text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="absolute bottom-6 left-6 right-6 bg-white text-black font-bold py-4 rounded-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[#A3FF00] transition-all"
                  >
                    Add to Cart — {product.price}
                  </button>
                </div>
                <div className="mt-6">
                  <h3 className="font-bold text-xl text-white mb-1">{product.name}</h3>
                  <p className="text-[#A3FF00] font-black">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
