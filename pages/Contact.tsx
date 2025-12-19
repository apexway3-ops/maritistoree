
import React from 'react';
import { Language, TranslationSet } from '../types';
import { TRANSLATIONS } from '../constants';

const Contact: React.FC<{ lang: Language }> = ({ lang }) => {
  const t: TranslationSet = TRANSLATIONS[lang];

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-16">
            <div className="space-y-6">
              <span className="text-base tracking-[0.4em] text-red-brand font-black uppercase block">Get In Touch</span>
              <h1 className="font-serif text-6xl md:text-8xl text-white uppercase tracking-tight font-black italic animate-fade-in-up">
                {t.contact_us}
              </h1>
              <p className="text-white/70 font-bold text-2xl max-w-md leading-relaxed">
                Connect with MARATI for exclusive consultations and bespoke silk designs.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex space-x-8 items-center">
                <div className="w-4 h-4 bg-red-brand rounded-full shadow-[0_0_15px_rgba(206,17,38,1)]" />
                <div>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-red-brand font-black mb-3 underline decoration-2 underline-offset-4">Location</h3>
                  <p className="text-white font-black text-2xl uppercase tracking-tight">
                    Heritage Court, Sukhumvit 24<br />Bangkok, Thailand
                  </p>
                </div>
              </div>
              <div className="flex space-x-8 items-center">
                <div className="w-4 h-4 bg-red-brand rounded-full shadow-[0_0_15px_rgba(206,17,38,1)]" />
                <div>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-red-brand font-black mb-3 underline decoration-2 underline-offset-4">Concierge</h3>
                  <p className="text-white font-black text-2xl uppercase tracking-tight">
                    concierge@marati-store.com<br />
                    +66 (0) 2 123 4567
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-10 bg-dark-brand p-12 lg:p-16 shadow-2xl border-t-8 border-red-brand relative overflow-hidden rounded-lg">
            <div className="absolute inset-0 thai-pattern-red opacity-10" />
            <div className="relative z-10 space-y-10">
              <div className="space-y-4">
                <label className="text-base uppercase tracking-[0.3em] text-red-brand font-black block">
                  {t.contact_form_name}
                </label>
                <input 
                  type="text" 
                  className="w-full bg-black/60 border-b-4 border-white/20 py-4 px-3 focus:border-red-brand outline-none transition-all text-white text-2xl font-black placeholder:text-white/20"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-4">
                <label className="text-base uppercase tracking-[0.3em] text-red-brand font-black block">
                  {t.contact_form_email}
                </label>
                <input 
                  type="email" 
                  className="w-full bg-black/60 border-b-4 border-white/20 py-4 px-3 focus:border-red-brand outline-none transition-all text-white text-2xl font-black placeholder:text-white/20"
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-4">
                <label className="text-base uppercase tracking-[0.3em] text-red-brand font-black block">
                  {t.contact_form_message}
                </label>
                <textarea 
                  rows={4}
                  className="w-full bg-black/60 border-b-4 border-white/20 py-4 px-3 focus:border-red-brand outline-none transition-all text-white text-2xl font-black resize-none placeholder:text-white/20"
                  placeholder="Share your inquiry..."
                />
              </div>
              <button className="w-full bg-red-brand text-white text-xl tracking-[0.4em] uppercase py-6 font-black hover:bg-white hover:text-red-brand transition-all duration-500 shadow-2xl transform hover:scale-[1.02] active:scale-95">
                {t.contact_form_submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
