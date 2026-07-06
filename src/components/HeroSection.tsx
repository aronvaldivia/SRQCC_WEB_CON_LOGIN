import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ShieldCheck, Home, CalendarCheck, Sparkles, MapPin, TreePine } from 'lucide-react';
import { HERO_IMAGE } from '../data/clubData';
import { ModalType } from '../types';

interface HeroSectionProps {
  onOpenModal: (type: ModalType, payload?: any) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal }) => {
  const scrollToWelcome = () => {
    const welcomeEl = document.getElementById('bienvenida');
    if (welcomeEl) {
      welcomeEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-forest-950 text-white pt-36 sm:pt-40 pb-8"
    >
      {/* Background Panoramic Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Vista panorámica Club Campestre"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow transition-transform duration-10000"
        />
        {/* Dark luxury overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/50 to-forest-950/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-forest-950/40 to-forest-950" />
      </div>

      {/* Hero Content Center */}
      <div className="relative z-10 my-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl space-y-5">
          
          {/* Top Pill Accent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel text-gold-300 text-[10px] sm:text-xs font-medium tracking-wider uppercase border border-gold-400/20 shadow-sm mt-2 sm:mt-4"
          >
            <TreePine className="w-3.5 h-3.5 text-gold-400" />
            <span>Tu Club Privado de Tranquilidad</span>
            <span className="w-1 h-1 rounded-full bg-gold-400 animate-ping" />
          </motion.div>

          {/* Main Title Required:
              - Naturaleza.
              - Deporte.
              - Convivencia.
          */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-cream-50 leading-[1.08]"
          >
            <span className="block text-cream-50">Santa Rosa De Quives.</span>
            <span className="block text-gold-gradient">Country Club.</span>
          
          </motion.h1>

          {/* Subtitle Required:
              "Un lugar exclusivo para disfrutar la vida al aire libre y crear recuerdos inolvidables en familia."
          */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-cream-100/90 font-light max-w-2xl leading-relaxed"
          >
            Un lugar exclusivo para disfrutar la vida al aire libre y crear recuerdos inolvidables en familia.
          </motion.p>

          {/* Action Buttons Required:
              - Soy Asociado
              - Consultar bungalow
          */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5"
          >
            {/* Button 1: Soy Asociado */}
            <button
              onClick={() => onOpenModal('associate')}
              className="px-8 py-4 rounded-full glass-panel hover:bg-forest-900/90 text-cream-50 border border-gold-400/50 hover:border-gold-300 font-medium text-sm sm:text-base tracking-wide transition-all duration-300 flex items-center justify-center gap-2.5 group shadow-xl hover:shadow-gold-500/10 focus:outline-none"
              id="hero-btn-asociado"
            >
              <ShieldCheck className="w-5 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
              <span>Soy Asociado</span>
            </button>

            {/* Button 2: Consultar bungalow */}
            <button
              onClick={() => onOpenModal('bungalow')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 text-forest-950 font-semibold text-sm sm:text-base tracking-wide shadow-2xl hover:shadow-gold-400/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 group focus:outline-none"
              id="hero-btn-bungalow"
            >
              <CalendarCheck className="w-5 h-4 text-forest-950 group-hover:scale-110 transition-transform" />
              <span>Consultar bungalow</span>
            </button>
          </motion.div>

          {/* Quick Stats / Mini badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-gold-500/20 max-w-xl text-cream-200/80 text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>15+ Hectáreas verdes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>Piscina Olímpica</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>Seguridad Privada 24/7</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator at Bottom */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative z-10 flex flex-col items-center justify-center pt-4"
      >
        <button
          onClick={scrollToWelcome}
          className="group flex flex-col items-center gap-2 text-cream-200/70 hover:text-gold-300 transition-colors focus:outline-none"
          aria-label="Desplazar hacia la siguiente sección"
          id="hero-scroll-indicator"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] font-medium text-gold-300/80 group-hover:text-gold-200">
            Descubrir
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-gold-400/40 group-hover:border-gold-300 flex items-start justify-center p-1.5 transition-colors">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-gold-400 rounded-full"
            />
          </div>
          <ChevronDown className="w-4 h-4 text-gold-400 group-hover:translate-y-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};
