
import React from 'react';
import { Language } from '../types';
import { PRODUCTS, TRANSLATIONS } from '../constants';

const ShopAll: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  return (
    <div className="bg-black min-h-screen text-white pb-32">
      <div className="max-w-7xl mx-auto px-4 py-24">
        <header className="mb-24 text-center opacity-0 animate-fade-in-up">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 text-white tracking-tight font-black uppercase italic shimmer-text">{t.nav_shop}</h1>
          <div className="h-1.5 w-24 bg-red-brand mx-auto rounded-full shadow-[0_0_15px_rgba(206,17,38,0.5)]" />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-20">
          {PRODUCTS.map((product, idx) => (
            <div key={product.id} className="group opacity-0 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="aspect-[3/4] overflow-hidden bg-stone-900 mb-8 relative border border-white/5 group-hover:border-red-brand transition-all duration-500 shadow-xl hover-lift">
                <img
                  src={product.image}
                  alt={lang === 'TH' ? product.name_th : product.name_en}
                  className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-red-brand/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <button className="bg-white text-red-brand px-8 py-3 text-xs tracking-[0.3em] uppercase font-black transform translate-y-6 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                    DETAILS
                  </button>
                </div>
              </div>
              <div className="space-y-2 text-center transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                <h2 className="text-lg font-black text-white tracking-tight uppercase group-hover:text-red-brand transition-colors">
                  {lang === 'TH' ? product.name_th : product.name_en}
                </h2>
                <p className="text-sm text-white/50 font-medium italic tracking-wide">
                  {lang === 'TH' ? product.description_th : product.description_en}
                </p>
                <p className="text-xl font-black text-red-brand pt-2">
                  ฿{product.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopAll;
