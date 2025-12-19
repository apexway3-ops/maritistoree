
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Language, TranslationSet } from '../types';
import { TRANSLATIONS } from '../constants';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const t: TranslationSet = TRANSLATIONS[lang];
  const location = useLocation();

  const navLinks = [
    { name: t.nav_home, path: '/' },
    { name: t.nav_shop, path: '/shop' },
    { name: t.nav_catalog, path: '/catalog' },
    { name: t.nav_campaign, path: '/campaign' },
    { name: t.nav_contact, path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-[100] bg-black/90 backdrop-blur-md border-b border-red-brand/40 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex flex-col items-center">
            <Link to="/" className="font-serif text-2xl md:text-3xl tracking-[0.1em] text-red-brand font-black hover:opacity-80 transition-opacity">
              MARATI
            </Link>
            <span className="text-[8px] md:text-[10px] tracking-[0.5em] text-white/90 -mt-1 uppercase font-bold">Store</span>
          </div>
          
          {/* Desktop Links (Hidden on Mobile) */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-widest transition-all duration-300 uppercase font-bold ${
                  location.pathname === link.path ? 'text-red-brand underline underline-offset-8 decoration-2' : 'text-white hover:text-red-brand'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'TH' ? 'EN' : 'TH')}
              className="text-[10px] md:text-sm font-black tracking-widest text-white hover:bg-red-brand border-2 border-red-brand px-3 py-1 md:px-4 md:py-2 rounded transition-all active:scale-95"
            >
              {lang === 'TH' ? 'EN' : 'TH'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
