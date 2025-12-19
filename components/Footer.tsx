
import React from 'react';
import { Language } from '../types';

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <footer className="bg-black text-white py-24 px-6 border-t-4 border-red-brand">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16 text-center md:text-left">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl tracking-[0.1em] uppercase font-black text-red-brand italic">MARATI</h2>
            <p className="text-base tracking-tight text-white/70 leading-relaxed font-bold uppercase max-w-sm mx-auto md:mx-0">
              The soul of Thai heritage, woven into contemporary masterpieces.
            </p>
          </div>
          
          <div className="space-y-8">
             <h3 className="text-sm font-black tracking-[0.3em] uppercase text-red-brand mb-6">Explore</h3>
             <ul className="space-y-4 text-sm tracking-widest text-white/60 uppercase font-black">
               <li><a href="#" className="hover:text-red-brand transition-colors">Our Heritage</a></li>
               <li><a href="#" className="hover:text-red-brand transition-colors">Artisan Stories</a></li>
               <li><a href="#" className="hover:text-red-brand transition-colors">Private Viewing</a></li>
             </ul>
          </div>

          <div className="space-y-8">
             <h3 className="text-sm font-black tracking-[0.3em] uppercase text-red-brand mb-6">Connect</h3>
             <ul className="space-y-4 text-sm tracking-widest text-white/60 uppercase font-black">
               <li>Instagram: <span className="text-white">@marati.store</span></li>
               <li>Facebook: <span className="text-white">Marati Store</span></li>
               <li>LINE: <span className="text-white">@marati</span></li>
             </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <p className="text-[10px] tracking-[0.4em] text-white/30 uppercase font-black">
            © 2025 MARATI STORE. PRESERVING HERITAGE.
          </p>
          <div className="flex space-x-8 text-[10px] tracking-[0.4em] text-white/30 uppercase font-black">
            <a href="#" className="hover:text-red-brand transition-colors">Legal</a>
            <a href="#" className="hover:text-red-brand transition-colors">Concierge</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
