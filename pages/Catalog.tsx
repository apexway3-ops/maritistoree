
import React from 'react';
import { Language } from '../types';

const Catalog: React.FC<{ lang: Language }> = ({ lang }) => {
  const images = [
    "https://instasize.com/api/image/289491573b3e011e46162d6206a41a71d711e59a15027a41a9b618b593848fad.jpeg",
    "https://instasize.com/api/image/48183523d954ebf359bdb83c15d05d9d8613c689b055dc0a806484593c23e16a.jpeg",
    "https://instasize.com/api/image/2916d5a9dbc7e407c71fabe8d28ad6ec5d9540188c929f872db0611ad087332e.jpeg",
    "https://instasize.com/api/image/743b3feed399745fb4041872db1da5935bf3a0906a4d96d71d1c7351e031b4b4.jpeg",
  ];

  return (
    <div className="bg-black min-h-screen text-white pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-24">
        <header className="mb-24 text-center opacity-0 animate-fade-in-up">
          <h1 className="font-serif text-7xl md:text-9xl mb-8 text-white tracking-tighter font-black uppercase italic">
            {lang === 'TH' ? 'แคตตาล็อก' : 'Catalog'}
          </h1>
          <div className="h-2 w-20 bg-red-brand mx-auto rounded-full" />
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-12">
            <div className="relative group overflow-hidden opacity-0 animate-fade-in-up delay-100 shadow-2xl border border-white/5">
              <img src={images[0]} className="w-full grayscale hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-12">
                <span className="text-white uppercase text-2xl tracking-[0.3em] font-black italic">Legacy Series</span>
              </div>
            </div>
            <div className="relative group overflow-hidden opacity-0 animate-fade-in-up delay-300 shadow-2xl border border-white/5">
              <img src={images[1]} className="w-full grayscale hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-red-brand/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-12">
                <span className="text-white uppercase text-2xl tracking-[0.3em] font-black italic">Silk Bloom</span>
              </div>
            </div>
          </div>
          <div className="space-y-12 md:pt-32">
            <div className="relative group overflow-hidden opacity-0 animate-fade-in-up delay-200 shadow-2xl border border-white/5">
              <img src={images[2]} className="w-full grayscale hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-12">
                <span className="text-white uppercase text-2xl tracking-[0.3em] font-black italic">Modern Heritage</span>
              </div>
            </div>
            <div className="relative group overflow-hidden opacity-0 animate-fade-in-up delay-500 shadow-2xl border border-white/5">
              <img src={images[3]} className="w-full grayscale hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-red-brand/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-12">
                <span className="text-white uppercase text-2xl tracking-[0.3em] font-black italic">Eternal Weave</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
