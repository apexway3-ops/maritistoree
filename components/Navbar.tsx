
import React, { useState } from 'react';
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
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: t.nav_home, path: '/' },
    { name: t.nav_shop, path: '/shop' },
    { name: t.nav_catalog, path: '/catalog' },
    { name: t.nav_campaign, path: '/campaign' },
    { name: t.nav_contact, path: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-[100] bg-black/95 backdrop-blur-md border-b border-red-brand/40 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          {/* Mobile Menu Button (Left) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-red-brand focus:outline-none transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger Icon */}
              <div className="w-6 h-5 relative flex flex-col justify-between items-center">
                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 transform ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Logo (Centered on mobile, left on desktop) */}
          <div className="flex-shrink-0 flex flex-col items-center md:items-start absolute left-1/2 md:static transform -translate-x-1/2 md:translate-x-0">
            <Link to="/" onClick={closeMenu} className="font-serif text-2xl md:text-3xl tracking-[0.1em] text-red-brand font-black hover:opacity-80 transition-opacity">
              MARATI
            </Link>
            <span className="text-[8px] md:text-[10px] tracking-[0.5em] text-white/90 -mt-1 uppercase font-bold">Store</span>
          </div>
          
          {/* Desktop Links */}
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

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-20 left-0 w-full bg-black border-b border-red-brand/40 transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-6 py-10 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={`block text-xl tracking-[0.2em] font-black uppercase transition-all ${
                location.pathname === link.path ? 'text-red-brand pl-4 border-l-4 border-red-brand' : 'text-white pl-0'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col space-y-2">
              <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-black">Find us on</span>
              <div className="flex space-x-4">
                <span className="text-white/60 text-xs font-bold uppercase tracking-widest">IG @MARATI.STORE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
