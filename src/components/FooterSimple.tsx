import React from 'react';
import { ShieldCheck, MapPin, Phone, Mail, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { CLUB_LOGO_URL } from '../data/clubData';
import { ModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: ModalType, payload?: any) => void;
}

export const FooterSimple: React.FC<FooterProps> = ({ onOpenModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-950 text-cream-100 border-t border-gold-500/20 pt-16 pb-12 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-gold-500/20">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-forest-900 border border-gold-400/50 flex items-center justify-center shrink-0 shadow-md">
                <img
                  src={CLUB_LOGO_URL}
                  alt="Logo Club Campestre"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-cream-50">
                CLUB CAMPESTRE
              </span>
            </div>

            <p className="text-xs text-cream-200/70 leading-relaxed font-light max-w-sm">
              Un lugar exclusivo para disfrutar la vida al aire libre y crear recuerdos inolvidables en familia. Naturaleza, deporte y convivencia en un ambiente 100% privado.
            </p>

            <div className="pt-2 flex items-center gap-3 text-gold-400">
              <a href="#facebook" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-full bg-forest-900 border border-gold-500/20 flex items-center justify-center hover:bg-gold-400 hover:text-forest-950 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-full bg-forest-900 border border-gold-500/20 flex items-center justify-center hover:bg-gold-400 hover:text-forest-950 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-gold-400">
              Secciones
            </h4>
            <ul className="space-y-2 text-cream-200/80">
              <li>
                <a href="#inicio" onClick={scrollToTop} className="hover:text-gold-300 transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#bienvenida" className="hover:text-gold-300 transition-colors">
                  Servicios & Instalaciones
                </a>
              </li>
              <li>
                <button onClick={() => onOpenModal('info', { tab: 'eventos' })} className="hover:text-gold-300 transition-colors text-left">
                  Eventos
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('payments')} className="hover:text-gold-300 transition-colors text-left">
                  Pago en línea
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('info', { tab: 'institucional' })} className="hover:text-gold-300 transition-colors text-left">
                  Información Institucional
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('inquiry')} className="hover:text-gold-300 transition-colors text-left">
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Access & Contact */}
          <div className="md:col-span-4 space-y-3 text-xs">
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-gold-400">
              Atención al Asociado
            </h4>
            <div className="space-y-2 text-cream-200/80">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                <span>Av. Los Eucaliptos Km 24.5, Valle Campestre</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span>Central: (01) 480-9200 / +51 999 888 777</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <span>atencion@clubcampestre.pe</span>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenModal('associate')}
                className="px-4 py-2 rounded-full glass-panel border border-gold-400/40 text-gold-300 hover:text-white text-[11px] font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Ingreso Portal de Socios</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-cream-300/60">
          <p>© {new Date().getFullYear()} Club Campestre. Todos los derechos reservados. Experiencia Premium Familiar.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gold-400 hover:text-gold-200 transition-colors focus:outline-none"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
