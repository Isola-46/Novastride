
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import FeaturedProducts from './components/FeaturedProducts';
import Benefits from './components/Benefits';
import LimitedOffer from './components/LimitedOffer';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import SearchOverlay from './components/SearchOverlay';
import ShopPage from './components/ShopPage';
import AboutPage from './components/AboutPage';
import CheckoutPage from './components/CheckoutPage';
import WishlistPage from './components/WishlistPage';
import ReturnsPage from './components/ReturnsPage';
import ContactPage from './components/ContactPage';
import SustainabilityPage from './components/SustainabilityPage';
import PrivacyPage from './components/PrivacyPage';
import SizeGuideModal from './components/SizeGuideModal';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { ViewState, CartItem, Product } from './types';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [hasFirstOrderDiscount, setHasFirstOrderDiscount] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleOrderSuccess = () => {
    setCartItems([]);
    setCurrentView('success');
  };

  const toggleWishlist = (product: Product) => {
    setWishlistItems(prev => {
      const isWishlisted = prev.find(item => item.id === product.id);
      if (isWishlisted) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const claimDiscount = () => {
    setHasFirstOrderDiscount(true);
    setCurrentView('checkout');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <Hero onShopNow={() => setCurrentView('checkout')} onExplore={() => setCurrentView('collections')} />
            <SocialProof />
            <FeaturedProducts 
              onAddToCart={addToCart} 
              onToggleWishlist={toggleWishlist} 
              wishlistIds={wishlistItems.map(i => i.id)} 
            />
            <Benefits />
            <LimitedOffer onClaim={claimDiscount} />
            <Testimonials />
            <Newsletter />
          </>
        );
      case 'men':
      case 'women':
      case 'collections':
        return (
          <ShopPage 
            category={currentView} 
            onAddToCart={addToCart} 
            onToggleWishlist={toggleWishlist}
            wishlistIds={wishlistItems.map(i => i.id)}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'returns':
        return <ReturnsPage />;
      case 'contact':
        return <ContactPage />;
      case 'sustainability':
        return <SustainabilityPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'wishlist':
        return (
          <WishlistPage 
            items={wishlistItems} 
            onAddToCart={addToCart} 
            onRemove={toggleWishlist} 
            onBack={() => setCurrentView('home')} 
          />
        );
      case 'checkout':
        return (
          <CheckoutPage 
            cartItems={cartItems} 
            onRemove={removeFromCart} 
            onUpdateQty={updateQuantity} 
            onBack={() => setCurrentView('home')} 
            onSuccess={handleOrderSuccess}
            hasDiscount={hasFirstOrderDiscount}
          />
        );
      case 'success':
        return (
          <div className="pt-48 pb-24 text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#A3FF00]/10 text-[#A3FF00] mb-8 animate-bounce">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="text-6xl font-black text-white mb-6 uppercase italic tracking-tighter">Order Complete!</h1>
            <p className="text-xl text-white/50 max-w-md mx-auto mb-12">
              Payment confirmed. Your NovaStride sneakers are being prepped for dispatch. Check your email for details.
            </p>
            <button 
              onClick={() => setCurrentView('home')}
              className="bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-[#A3FF00] transition-all flex items-center justify-center space-x-2 mx-auto"
            >
              <Sparkles size={20} />
              <span>Continue Striding</span>
            </button>
          </div>
        );
      default:
        return <div className="pt-40 text-center">Page not found</div>;
    }
  };

  return (
    <div className="min-h-screen selection:bg-[#A3FF00] selection:text-black bg-[#0B0B0D]">
      <Header 
        isScrolled={isScrolled} 
        cartCount={cartCount} 
        wishlistCount={wishlistCount}
        onViewChange={setCurrentView} 
        onSearchClick={() => setIsSearchOpen(true)}
      />
      <main>
        {renderView()}
      </main>
      <Footer 
        onViewChange={setCurrentView} 
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onAddToCart={addToCart} />
      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
};

export default App;
