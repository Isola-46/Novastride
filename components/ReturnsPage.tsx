
import React from 'react';
import { RefreshCw, ShieldCheck, Truck } from 'lucide-react';

const ReturnsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter uppercase italic text-white">Returns & Exchanges</h1>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 bg-white/5 border border-white/5 rounded-3xl">
            <RefreshCw className="text-[#FF6B00] mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">7-Day Free Returns</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              If the fit isn't right, return them within 7 days. No questions asked, provided they are in unworn condition.
            </p>
          </div>
          <div className="p-8 bg-white/5 border border-white/5 rounded-3xl">
            <Truck className="text-[#A3FF00] mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Fast Collection</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Our courier will pick up the package from your doorstep within 48 hours of your request.
            </p>
          </div>
          <div className="p-8 bg-white/5 border border-white/5 rounded-3xl">
            <ShieldCheck className="text-[#FF6B00] mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Quality Guarantee</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Every pair is inspected before shipping. If you find a manufacturing defect, we replace it instantly.
            </p>
          </div>
        </div>

        <div className="max-w-3xl space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 italic">The Process</h2>
            <ol className="list-decimal list-inside space-y-4 text-white/60">
              <li>Log in to your account or use the guest portal.</li>
              <li>Select the item you wish to return or exchange.</li>
              <li>Specify the reason and your preferred action (refund or size swap).</li>
              <li>Pack the sneakers in their original NovaStride box.</li>
              <li>Hand over the package to our verified courier.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 italic">Refund Timeline</h2>
            <p className="text-white/60 leading-relaxed">
              Once we receive and inspect your return, refunds are processed within 3-5 business days to your original payment method. Exchanges are shipped out the next business day after inspection.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ReturnsPage;
