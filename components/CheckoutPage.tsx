
import React, { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, Minus, Plus, ArrowLeft, CreditCard, Lock, Sparkles, Loader2, Truck, Check, X, AlertCircle } from 'lucide-react';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onBack: () => void;
  onSuccess: () => void;
  hasDiscount: boolean;
}

type PaymentMethod = 'card' | 'pod';

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cartItems, onRemove, onUpdateQty, onBack, onSuccess, hasDiscount }) => {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showPODConfirmation, setShowPODConfirmation] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.priceNumber * item.quantity, 0);
  const discountAmount = hasDiscount ? subtotal * 0.1 : 0;
  const shipping = subtotal > 0 ? 5000 : 0;
  const total = subtotal - discountAmount + shipping;

  const formatPrice = (num: number) => `₦${Math.round(num).toLocaleString()}`;

  const validateForm = () => {
    if (!email || !fullName || !address || !phone) {
      alert("Please fill in all shipping details first.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }
    if (phone.length < 10) {
      alert("Please enter a valid phone number.");
      return false;
    }
    return true;
  };

  const handlePaymentClick = () => {
    if (!validateForm()) return;

    if (paymentMethod === 'card') {
      handlePaystackPayment();
    } else {
      setShowPODConfirmation(true);
    }
  };

  const handlePaystackPayment = () => {
    setIsProcessing(true);
    const amountInKobo = Math.round(total * 100);

    const handler = (window as any).PaystackPop.setup({
      key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Replace with your real Paystack Public Key
      email: email,
      amount: amountInKobo,
      currency: 'NGN',
      ref: 'NS-' + Math.floor((Math.random() * 1000000000) + 1),
      metadata: {
        custom_fields: [
          {
            display_name: "Full Name",
            variable_name: "full_name",
            value: fullName
          },
          {
            display_name: "Phone Number",
            variable_name: "phone_number",
            value: phone
          }
        ]
      },
      callback: (response: any) => {
        setIsProcessing(false);
        onSuccess();
      },
      onClose: () => {
        setIsProcessing(false);
      }
    });

    handler.openIframe();
  };

  const handleConfirmPODOrder = () => {
    setShowPODConfirmation(false);
    setIsProcessing(true);
    // Simulate a brief processing time for order placement
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h2 className="text-4xl font-black text-white mb-6 uppercase italic tracking-tighter">Your cart is empty</h2>
        <button 
          onClick={onBack}
          className="bg-[#A3FF00] text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-all"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 relative">
      <div className="container mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-white/40 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
              <h2 className="text-3xl font-black text-white mb-8 uppercase italic tracking-tight">Checkout</h2>
              
              <div className="space-y-8">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-8 border-b border-white/5">
                    <img src={item.image} alt={item.name} className="w-24 h-24 rounded-2xl object-cover bg-black" />
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="font-bold text-white text-lg">{item.name}</h4>
                      <p className="text-sm text-white/40 mb-2">{item.description}</p>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-red-500 hover:text-red-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center sm:justify-start space-x-1"
                      >
                        <Trash2 size={14} />
                        <span>Remove Item</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-4 bg-black/40 px-4 py-2 rounded-xl border border-white/10">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="text-white hover:text-[#A3FF00] transition-colors"><Minus size={16} /></button>
                      <span className="text-white font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} className="text-white hover:text-[#A3FF00] transition-colors"><Plus size={16} /></button>
                    </div>
                    <div className="text-white font-black text-xl">
                      {formatPrice(item.priceNumber * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping Form */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-white mb-6">Shipping Details</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Enter your full name" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all placeholder:text-white/10" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="yourname@email.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all placeholder:text-white/10" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="080 1234 5678" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all placeholder:text-white/10" 
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Delivery Address</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Street address, City, State" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all placeholder:text-white/10" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-4">
            <div className="bg-[#1A1A1D] border border-white/10 rounded-[2.5rem] p-8 sticky top-32">
              <h3 className="text-xl font-bold text-white mb-8 uppercase tracking-tight">Order Summary</h3>
              
              {/* Payment Method Selector */}
              <div className="mb-8 p-1 bg-black/40 rounded-2xl border border-white/5 flex">
                <button 
                  onClick={() => setPaymentMethod('card')}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${paymentMethod === 'card' ? 'bg-white/10 text-[#A3FF00]' : 'text-white/40 hover:text-white'}`}
                >
                  <CreditCard size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Card</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('pod')}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl transition-all ${paymentMethod === 'pod' ? 'bg-white/10 text-[#A3FF00]' : 'text-white/40 hover:text-white'}`}
                >
                  <Truck size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">POD</span>
                </button>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-white/50">
                  <span className="text-sm font-medium">Subtotal</span>
                  <span className="text-white font-bold">{formatPrice(subtotal)}</span>
                </div>
                {hasDiscount && (
                  <div className="flex justify-between text-[#A3FF00] font-bold">
                    <span className="flex items-center text-sm"><Sparkles size={14} className="mr-1" /> First Order 10% OFF</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/50">
                  <span className="text-sm font-medium">Shipping</span>
                  <span className="text-white font-bold">{formatPrice(shipping)}</span>
                </div>
                <div className="h-px bg-white/5 my-4"></div>
                <div className="flex justify-between text-xl font-black text-white">
                  <span>Total</span>
                  <span className="text-[#A3FF00]">{formatPrice(total)}</span>
                </div>
              </div>

              {paymentMethod === 'pod' && (
                <div className="mb-6 p-4 rounded-2xl bg-[#A3FF00]/5 border border-[#A3FF00]/10 flex items-start space-x-3">
                  <div className="mt-1 text-[#A3FF00]">
                    <Check size={16} />
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed font-medium">
                    You'll pay when your sneakers arrive. Cash, POS or Transfer are accepted by the delivery courier.
                  </p>
                </div>
              )}

              <button 
                onClick={handlePaymentClick}
                disabled={isProcessing}
                className="w-full bg-[#A3FF00] text-black py-5 rounded-2xl font-black text-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3 mb-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_40px_rgba(163,255,0,0.15)] group"
              >
                {isProcessing ? (
                  <Loader2 className="animate-spin" size={22} />
                ) : paymentMethod === 'card' ? (
                  <CreditCard size={22} className="group-hover:translate-y-[-2px] transition-transform" />
                ) : (
                  <Truck size={22} className="group-hover:translate-x-[2px] transition-transform" />
                )}
                <span>
                  {isProcessing 
                    ? (paymentMethod === 'card' ? 'Initializing...' : 'Confirming Order...') 
                    : (paymentMethod === 'card' ? 'Pay Now' : 'Complete Order')}
                </span>
              </button>

              <div className="flex flex-col items-center space-y-4">
                <div className="flex items-center justify-center space-x-2 text-white/30 text-[10px] font-black uppercase tracking-[0.2em]">
                  <Lock size={12} />
                  <span>Secure 256-bit SSL Protection</span>
                </div>
                {paymentMethod === 'card' && (
                  <div className="flex items-center space-x-4 opacity-20 grayscale">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POD Confirmation Modal */}
      {showPODConfirmation && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={() => setShowPODConfirmation(false)} 
          />
          <div className="relative w-full max-w-lg bg-[#1A1A1D] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.8)] animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowPODConfirmation(false)}
              className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-[#FF6B00]/10 rounded-full flex items-center justify-center text-[#FF6B00] mb-8">
                <Truck size={40} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 uppercase italic tracking-tighter leading-none">Confirm Your <br />POD Order</h3>
              <p className="text-white/50 mb-8 leading-relaxed">
                You are placing an order for <span className="text-[#A3FF00] font-bold">{formatPrice(total)}</span>. Please ensure someone is available at the delivery address to pay via <span className="text-white font-bold">Cash, POS or Transfer</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <button 
                  onClick={handleConfirmPODOrder}
                  className="flex-1 bg-[#A3FF00] text-black py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-[0_10px_30px_rgba(163,255,0,0.2)]"
                >
                  Yes, Place Order
                </button>
                <button 
                  onClick={() => setShowPODConfirmation(false)}
                  className="flex-1 bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                >
                  Edit Details
                </button>
              </div>

              <div className="mt-8 flex items-center space-x-2 text-[10px] text-white/20 uppercase tracking-[0.2em] font-black">
                <AlertCircle size={12} />
                <span>By confirming, you agree to our delivery terms.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
