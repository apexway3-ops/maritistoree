
import React from 'react';
import { Language } from '../types';

const Campaign: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="pb-24">
      <div className="h-[80vh] w-full overflow-hidden relative mb-16">
        <img 
          src="https://instasize.com/api/image/6772dd183debf74a2392e5b833c8f135e499bebd603f06e17d0ae1d7e562353d.jpeg" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <span className="text-xs tracking-[0.5em] uppercase mb-4 block">Legacy Reinvented</span>
            <h1 className="font-serif text-5xl md:text-7xl">SILK BLOOM</h1>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-6">
          <h2 className="font-serif text-3xl">The Art of Handweaving</h2>
          <p className="text-stone-600 leading-relaxed font-light">
            Every thread tells a story of patience, skill, and heritage. Our artisans in Northeast Thailand dedicate weeks to a single bolt of silk, using traditional looms that have been in their families for generations.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-8">
            <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1000" className="w-full h-80 object-cover" />
            <img src="https://images.unsplash.com/photo-1533134486753-c833f0ed4866?auto=format&fit=crop&q=80&w=1000" className="w-full h-80 object-cover" />
        </div>

        <div className="text-center space-y-6">
          <h2 className="font-serif text-3xl">Modern Silhouettes</h2>
          <p className="text-stone-600 leading-relaxed font-light">
            Thanyalak transforms these ancient textiles into silhouettes that belong on the streets of Paris, New York, and Tokyo. It’s about more than preservation; it’s about the evolution of Thai silk.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Campaign;
