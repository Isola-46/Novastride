
import React, { useState, useMemo } from 'react';
import { FEATURED_PRODUCTS } from '../constants';
import { Product } from '../types';
import { ShoppingBag, Heart, Filter, X, ChevronDown, ChevronUp } from 'lucide-react';

interface ShopPageProps {
  category: 'men' | 'women' | 'collections';
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  wishlistIds: string[];
}

const ShopPage: React.FC<ShopPageProps> = ({ category, onAddToCart, onToggleWishlist, wishlistIds }) => {
  const [isFilterMobileOpen, setIsFilterMobileOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  // Derived list of all unique colors and sizes from the current category
  const categoryProducts = useMemo(() => 
    FEATURED_PRODUCTS.filter(p => p.category === category),
    [category]
  );

  const availableColors = useMemo(() => {
    const colors = new Set<string>();
    categoryProducts.forEach(p => p.colors.forEach(c => colors.add(c)));
    return Array.from(colors);
  }, [categoryProducts]);

  const availableSizes = useMemo(() => {
    const sizes = new Set<string>();
    categoryProducts.forEach(p => p.sizes.forEach(s => sizes.add(s)));
    return Array.from(sizes).sort();
  }, [categoryProducts]);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return categoryProducts.filter(product => {
      const matchesPrice = product.priceNumber >= priceRange[0] && product.priceNumber <= priceRange[1];
      const matchesColor = selectedColors.length === 0 || product.colors.some(c => selectedColors.includes(c));
      const matchesSize = selectedSizes.length === 0 || product.sizes.some(s => selectedSizes.includes(s));
      return matchesPrice && matchesColor && matchesSize;
    });
  }, [categoryProducts, priceRange, selectedColors, selectedSizes]);

  const toggleColor = (color: string) => {
    setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const clearFilters = () => {
    setPriceRange([0, 100000]);
    setSelectedColors([]);
    setSelectedSizes([]);
  };

  const title = {
    men: "Men's Performance",
    women: "Women's Comfort",
    collections: "Exclusive Drops"
  }[category];

  const FilterSidebar = () => (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black uppercase italic text-white tracking-tight flex items-center">
          <Filter size={18} className="mr-2 text-[#A3FF00]" /> Filters
        </h3>
        <button 
          onClick={clearFilters}
          className="text-xs font-bold text-white/40 hover:text-[#A3FF00] transition-colors uppercase tracking-widest"
        >
          Clear All
        </button>
      </div>

      {/* Price Filter */}
      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-6">Price Range</h4>
        <div className="space-y-4">
          <input 
            type="range" 
            min="0" 
            max="100000" 
            step="5000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#A3FF00]"
          />
          <div className="flex justify-between text-sm font-bold text-white">
            <span>₦0</span>
            <span className="text-[#A3FF00]">Up to ₦{priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-6">Colors</h4>
        <div className="flex flex-wrap gap-3">
          {availableColors.map(color => (
            <button
              key={color}
              onClick={() => toggleColor(color)}
              className={`w-8 h-8 rounded-full border-2 transition-all transform hover:scale-110 ${selectedColors.includes(color) ? 'border-[#A3FF00] scale-110' : 'border-white/10'}`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 mb-6">Sizes</h4>
        <div className="grid grid-cols-3 gap-2">
          {availableSizes.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`py-2 rounded-lg border text-sm font-bold transition-all ${selectedSizes.includes(size) ? 'bg-[#A3FF00] text-black border-[#A3FF00]' : 'border-white/10 text-white/60 hover:border-white/30'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-32 pb-24 min-h-screen relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase italic text-white">{title}</h1>
            <p className="text-white/50 max-w-lg text-lg">
              High-octane design meets anatomical perfection. Explore our latest {category} essentials.
            </p>
          </div>
          <button 
            onClick={() => setIsFilterMobileOpen(true)}
            className="md:hidden flex items-center justify-center space-x-2 bg-white/5 border border-white/10 py-3 rounded-2xl text-white font-bold"
          >
            <Filter size={18} />
            <span>Filter & Sort</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-32">
              <FilterSidebar />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const isWishlisted = wishlistIds.includes(product.id);
                return (
                  <div key={product.id} className="group flex flex-col">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#1A1A1D] border border-white/5">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 flex flex-col space-y-2">
                        <button 
                          onClick={() => onToggleWishlist(product)}
                          className={`w-10 h-10 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-colors active:scale-90 ${isWishlisted ? 'bg-[#FF6B00]' : 'bg-white/10 hover:bg-[#FF6B00]'}`}
                        >
                          <Heart size={18} className={isWishlisted ? "fill-white" : ""} />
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
                      <h3 className="font-bold text-xl text-white mb-2">{product.name}</h3>
                      <p className="text-white/40 text-sm mb-4 leading-relaxed">{product.description}</p>
                      <div className="flex items-center space-x-2">
                        {product.sizes.map(s => (
                          <span key={s} className="text-[10px] font-bold text-white/20 border border-white/5 px-1.5 py-0.5 rounded">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {filteredProducts.length === 0 && (
                <div className="col-span-full py-32 text-center bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
                  <X size={48} className="mx-auto text-white/10 mb-6" />
                  <p className="text-2xl font-bold italic text-white/30 mb-4">No sneakers match your filters.</p>
                  <button 
                    onClick={clearFilters}
                    className="text-[#A3FF00] font-bold underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterMobileOpen && (
        <div className="fixed inset-0 z-[150] flex justify-end">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in" 
            onClick={() => setIsFilterMobileOpen(false)} 
          />
          <div className="relative w-full max-w-sm bg-[#0B0B0D] h-full overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black uppercase italic text-white tracking-tight">Filter</h3>
                <button 
                  onClick={() => setIsFilterMobileOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              <FilterSidebar />
              <button 
                onClick={() => setIsFilterMobileOpen(false)}
                className="w-full mt-12 bg-[#A3FF00] text-black py-5 rounded-2xl font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(163,255,0,0.2)]"
              >
                Show Results ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
