import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Phone, CreditCard, ShieldCheck, Calendar, Info, Sparkles } from 'lucide-react';
import { NAV_ITEMS, CLUB_LOGO_URL } from '../data/clubData';
import { ModalType } from '../types';

interface NavbarProps {
  onOpenModal: (type: ModalType, payload?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (itemId: string, href?: string) => {
    setMobileMenuOpen(false);
    if (itemId === 'experiencias') {
      const el = document.getElementById('experiencias');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (itemId === 'galeria') {
      const el = document.getElementById('galeria');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (itemId === 'pago-en-linea') {
      // Dejado para link externo futuro (vacío)
      if (href && href !== '#') {
        window.open(href, '_blank', 'noopener,noreferrer');
      }
    } else if (itemId === 'informacion-institucional') {
      onOpenModal('info', { tab: 'institucional' });
    } else if (itemId === 'servicios') {
      const el = document.getElementById('bienvenida');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (itemId === 'eventos') {
      onOpenModal('info', { tab: 'eventos' });
    } else if (itemId === 'contacto') {
      onOpenModal('inquiry');
    } else if (itemId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-forest-950/90 backdrop-blur-md shadow-2xl py-3 border-b border-gold-500/20'
          : 'bg-gradient-to-b from-forest-950/80 via-forest-950/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo (Left) */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group focus:outline-none"
            id="nav-logo"
          >
            {/* Crest Logo Image */}
            <div className="w-20 h-20 sm:w-24 sm:h-24  overflow-hidden group-hover:scale-105 transition-all duration-300 shrink-0 flex items-center justify-center">
              <img
                src={CLUB_LOGO_URL}
                alt="Logo Club Campestre"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center"
              />
            </div>
            
           
          </a>

          {/* Desktop Menu Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.href)}
                className="px-3 py-2 text-xs xl:text-sm font-medium text-cream-100 hover:text-gold-300 rounded-lg transition-all duration-200 hover:bg-white/5 relative group"
                id={`nav-item-${item.id}`}
              >
                {item.label}
                <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </button>
            ))}
          </nav>

          {/* Right Action: Botón destacado "Intranet" */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => onOpenModal('associate')}
              className="px-3.5 py-2 text-xs font-medium text-cream-200 hover:text-white transition-colors flex items-center gap-1.5"
              id="nav-button-asociado"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              <span>Zona Asociados</span>
            </button>

            <a
              href="https://loginjesus.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-forest-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded-full shadow-lg hover:shadow-gold-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group overflow-hidden border border-gold-300/50"
              id="nav-button-intranet"
            >
              <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-forest-950 fill-forest-950/20" />
              <span>Intranet</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://loginjesus.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest-950 bg-gold-400 rounded-full shadow flex items-center justify-center"
              id="mobile-quick-intranet"
            >
              Intranet
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-cream-100 hover:text-gold-300 focus:outline-none bg-forest-900/60 border border-gold-500/20"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-forest-950/95 backdrop-blur-xl border-b border-gold-500/20 px-4 pt-4 pb-6 mt-3 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.href)}
                className="flex items-center justify-between w-full text-left px-4 py-3 rounded-xl text-cream-100 hover:text-gold-300 hover:bg-forest-900/80 transition-colors"
              >
                <span className="text-sm font-medium">{item.label}</span>
                <ChevronRight className="w-4 h-4 text-gold-400/60" />
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-gold-500/20 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('associate');
              }}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase text-cream-100 border border-gold-400/40 bg-forest-900/50 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Soy Asociado</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('bungalow');
              }}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase text-forest-950 bg-gradient-to-r from-gold-300 to-gold-500 flex items-center justify-center gap-2 shadow"
            >
              <Calendar className="w-4 h-4" />
              <span>Consultar Bungalow</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
