
import React from 'react';
import { Language, TranslationSet } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const t: TranslationSet = TRANSLATIONS[lang];

  return (
    <div className="space-y-24 pb-32 bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://instasize.com/api/image/660981f5bdb01661ef89c4f0fa994799d408dc1f95fb09391cdd5758d8f190fe.jpeg"
            className="w-full h-full object-cover animate-fade-in"
            style={{ animationDuration: '3s' }}
            alt="MARATI STORE Background"
          />
          <div className="absolute inset-0 bg-black/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        </div>
        <div className="relative z-10 flex flex-col items-center text-center px-6">
          <div className="mb-8 opacity-0 animate-fade-in-up">
             <div className="w-24 h-24 border-2 border-red-brand rounded-full flex items-center justify-center mb-8 mx-auto shadow-[0_0_30px_rgba(206,17,38,0.5)]">
               <span className="font-serif text-4xl text-red-brand font-black">MS</span>
             </div>
          </div>
          <h1 className="font-serif text-6xl md:text-8xl text-white mb-6 tracking-tight font-black uppercase italic opacity-0 animate-fade-in-up delay-200">
            {t.hero_title}
          </h1>
          <p className="text-red-brand text-lg md:text-2xl font-bold tracking-[0.2em] max-w-3xl uppercase bg-black/40 backdrop-blur-md p-4 rounded border border-white/5 opacity-0 animate-fade-in-up delay-300">
            {t.hero_subtitle}
          </p>
          <Link 
            to="/shop"
            className="mt-12 px-12 py-5 bg-red-brand text-white text-base tracking-[0.3em] uppercase hover:bg-white hover:text-red-brand transition-all duration-500 font-black shadow-2xl rounded-sm opacity-0 animate-fade-in-up delay-500 group relative overflow-hidden"
          >
            <span className="relative z-10">{t.nav_shop}</span>
            <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </Link>
        </div>
      </section>

      {/* Brand Story */}
      <section className="relative py-32 overflow-hidden bg-dark-brand border-y border-red-brand/30">
        <div className="absolute inset-0 thai-pattern-red" />
        <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl mb-12 text-red-brand font-black uppercase tracking-tight italic opacity-0 animate-fade-in-up">
            {t.brand_story_title}
          </h2>
          <div className="w-24 h-1.5 bg-red-brand mx-auto mb-16 rounded-full" />
          <p className="text-white/90 leading-relaxed text-xl md:text-2xl font-medium px-4 md:px-12 opacity-0 animate-fade-in-up delay-300">
            {t.brand_story_content}
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-24 opacity-0 animate-fade-in-up">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 uppercase font-black tracking-tight">{t.featured_products}</h2>
          <div className="h-1.5 w-20 bg-red-brand rounded-full shadow-[0_0_15px_rgba(206,17,38,0.8)]" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {PRODUCTS.slice(0, 4).map((product, idx) => (
            <div 
              key={product.id} 
              className={`group cursor-pointer opacity-0 animate-fade-in-up`}
              style={{ animationDelay: `${idx * 150 + 200}ms` }}
            >
              <div className="aspect-[3/4] overflow-hidden mb-8 relative shadow-xl border border-white/5 group-hover:border-red-brand transition-all duration-500">
                <img
                  src={product.image}
                  alt={lang === 'TH' ? product.name_th : product.name_en}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-red-brand text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 text-center font-black uppercase tracking-[0.2em] text-xs">
                  SELECT
                </div>
              </div>
              <div className="text-center space-y-2 transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                <h3 className="text-lg font-black text-white tracking-tight uppercase group-hover:text-red-brand transition-colors">
                  {lang === 'TH' ? product.name_th : product.name_en}
                </h3>
                <p className="text-sm text-white/50 font-bold italic">
                  {lang === 'TH' ? product.description_th : product.description_en}
                </p>
                <p className="text-xl text-red-brand font-serif italic font-black pt-2">
                  ฿{product.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-24 opacity-0 animate-fade-in-up delay-700">
          <Link to="/shop" className="text-lg tracking-[0.3em] text-red-brand font-black uppercase border-b-4 border-red-brand pb-4 hover:text-white hover:border-white transition-all inline-block hover-lift">
            {t.view_all}
          </Link>
        </div>
      </section>

      {/* Campaign Teaser */}
      <section className="bg-red-brand grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] border-t-4 border-black">
        <div className="text-white flex flex-col justify-center items-center p-12 lg:p-20 text-center order-2 lg:order-1 relative bg-black">
          <div className="absolute inset-0 thai-pattern-red opacity-10" />
          <div className="relative z-10 space-y-8">
            <span className="text-sm tracking-[0.6em] uppercase font-black text-red-brand block opacity-0 animate-fade-in-up">SEASON 2025</span>
            <h2 className="font-serif text-5xl md:text-6xl font-black text-white uppercase italic opacity-0 animate-fade-in-up delay-200 shimmer-text">LUXE HERITAGE</h2>
            <p className="text-white/80 font-bold text-xl md:text-2xl max-w-lg leading-relaxed opacity-0 animate-fade-in-up delay-300">
              Preserving the soul of Thai craftsmanship for the contemporary world.
            </p>
            <Link to="/campaign" className="inline-block text-lg tracking-[0.3em] uppercase bg-red-brand px-12 py-5 text-white hover:bg-white hover:text-red-brand transition-all duration-500 font-black rounded-sm shadow-2xl opacity-0 animate-fade-in-up delay-500">
              EXPLORE
            </Link>
          </div>
        </div>
        <div className="relative order-1 lg:order-2 overflow-hidden h-96 lg:h-auto">
          <img
            src="https://instasize.com/api/image/02dcc2014647d379b5e341da76535c5f7a1926d3a7e3e6d9faff08cd850f42ea.jpeg"
            alt="Campaign Image"
            className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-[2s]"
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
