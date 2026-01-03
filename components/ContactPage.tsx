
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase italic text-white">Get in Touch</h1>
            <p className="text-xl text-white/50 mb-12">
              Have a question about a drop? Need sizing advice? Our team of sneaker experts is standing by.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="bg-[#A3FF00] p-4 rounded-2xl text-black">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Email Us</h4>
                  <p className="text-white/40">support@novastride.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="bg-[#FF6B00] p-4 rounded-2xl text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call Us</h4>
                  <p className="text-white/40">+234 (0) 800-NOVA-STRIDE</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="bg-white/10 p-4 rounded-2xl text-white">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Headquarters</h4>
                  <p className="text-white/40">Victoria Island, Lagos, Nigeria</p>
                  <p className="text-white/20 text-xs mt-1 uppercase tracking-widest">Global Ops: London, UK</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
            <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                  <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email</label>
                  <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Subject</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all appearance-none">
                  <option>Order Status</option>
                  <option>Size Inquiry</option>
                  <option>Returns & Exchanges</option>
                  <option>Collaboration</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-6 text-white outline-none focus:border-[#A3FF00] transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-[#A3FF00] text-black py-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_10px_30px_rgba(163,255,0,0.2)]">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
