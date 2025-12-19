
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
    <nav className="sticky top-0 z-50 bg-black border-b border-red-brand/40 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0 flex flex-col items-center">
            <Link to="/" className="font-serif text-3xl tracking-[0.1em] text-red-brand font-black">
              MARATI
            </Link>
            <span className="text-[10px] tracking-[0.5em] text-white/90 -mt-1 uppercase font-bold">Store</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-widest transition-all duration-300 uppercase font-bold ${
                  location.pathname === link.path ? 'text-red-brand underline underline-offset-8 decoration-2' : 'text-white hover:text-red-brand'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center">
            <button
              onClick={() => setLang(lang === 'TH' ? 'EN' : 'TH')}
              className="text-sm font-black tracking-widest text-white hover:bg-red-brand border-2 border-red-brand px-4 py-2 rounded transition-all"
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
