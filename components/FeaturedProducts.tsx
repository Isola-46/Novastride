
import React from 'react';
import { FEATURED_PRODUCTS } from '../constants';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface FeaturedProductsProps {
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  wishlistIds: string[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart, onToggleWishlist, wishlistIds }) => {
  return (
    <section id="new-arrivals" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-black mb-4 tracking-tight text-white">New Arrivals</h2>
            <p className="text-white/60 max-w-md">Discover the latest in high-performance footwear and street-ready style.</p>
          </div>
          <button className="group flex items-center space-x-2 text-[#A3FF00] font-bold text-sm uppercase tracking-widest hover:translate-x-1 transition-transform">
            <span>View All Sneakers</span>
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <div key={product.id} className="group relative">
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#1A1A1D] transition-all duration-500 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay Icons */}
                  <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={() => onToggleWishlist(product)}
                      className={`w-10 h-10 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-colors active:scale-90 ${isWishlisted ? 'bg-[#FF6B00]' : 'bg-white/10 hover:bg-[#FF6B00]'}`}
                    >
                      <Heart size={18} className={isWishlisted ? "fill-white" : ""} />
                    </button>
                    <button 
                      onClick={() => onAddToCart(product)}
                      className="w-10 h-10 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-[#A3FF00] hover:text-black transition-colors active:scale-90"
                    >
                      <ShoppingBag size={18} />
                    </button>
                  </div>

                  {/* Quick Buy Button on Mobile/Hover */}
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="absolute bottom-4 left-4 right-4 bg-white text-black font-bold py-3 rounded-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 active:bg-[#A3FF00] active:scale-[0.98] transition-all duration-300"
                  >
                    Quick Add
                  </button>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-white group-hover:text-[#FF6B00] transition-colors">{product.name}</h3>
                    <span className="font-black text-[#A3FF00]">{product.price}</span>
                  </div>
                  <p className="text-sm text-white/40 mb-4">{product.description}</p>
                  <div className="flex items-center space-x-1.5">
                    {product.colors.map((color, i) => (
                      <div 
                        key={i} 
                        className="w-3 h-3 rounded-full border border-white/10" 
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
