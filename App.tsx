
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ShopAll from './pages/ShopAll';
import Catalog from './pages/Catalog';
import Campaign from './pages/Campaign';
import Contact from './pages/Contact';
import { Language } from './types';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('TH');

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col silk-gradient overflow-x-hidden">
        <Navbar lang={lang} setLang={setLang} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/shop" element={<ShopAll lang={lang} />} />
            <Route path="/catalog" element={<Catalog lang={lang} />} />
            <Route path="/campaign" element={<Campaign lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
          </Routes>
        </main>

        <Footer lang={lang} />
      </div>
    </Router>
  );
};

export default App;
