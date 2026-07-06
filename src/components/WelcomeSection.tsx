import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, Trees, Trophy, Users, Shield, Compass } from 'lucide-react';
import { WELCOME_FEATURES } from '../data/clubData';
import { FeatureCard, ModalType } from '../types';

interface WelcomeSectionProps {
  onOpenModal: (type: ModalType, payload?: any) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onOpenModal }) => {
  const [activeFeature, setActiveFeature] = useState<FeatureCard | null>(null);

  return (
    <section
      id="bienvenida"
      className="relative py-24 sm:py-32 bg-cream-50 text-forest-950 overflow-hidden"
    >
      {/* Decorative Subtle Background Elements */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-forest-950/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-forest-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-900/10 text-forest-800 text-xs font-semibold tracking-widest uppercase border border-gold-500/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Bienvenidos a Club Campestre</span>
          </motion.div>

          {/* Centered Title Required: "Un entorno único para una vida plena" */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-forest-950"
            id="welcome-title"
          >
            Un entorno único para una vida plena
          </motion.h2>

          {/* Brief description about balance between nature, sports and community */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-forest-800/80 font-normal leading-relaxed pt-2 max-w-2xl mx-auto"
          >
            Diseñado cuidadosamente para brindar el equilibrio perfecto entre la serenidad de la naturaleza, la energía de la actividad deportiva de primer nivel y la calidez de una comunidad segura para toda la familia.
          </motion.p>
        </div>

        {/* 4 Feature Cards Grid Required:
            - 🌳 Naturaleza
            - 🎾 Deportes
            - 👨‍👩‍👧 Comunidad
            - 🛡 Seguridad
        */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WELCOME_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              onClick={() => setActiveFeature(feature)}
              className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-forest-950/10 border border-cream-200 hover:border-gold-400/50 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              id={`welcome-card-${feature.id}`}
            >
              {/* Card Accent Glow */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-gold-400/10 via-transparent to-transparent rounded-tr-3xl group-hover:from-gold-400/20 transition-all duration-300" />

              <div>
                {/* Icon Wrapper */}
                <div className="w-16 h-16 rounded-2xl bg-cream-100 group-hover:bg-forest-900 group-hover:text-gold-300 text-forest-900 border border-gold-500/20 flex items-center justify-center text-3xl mb-6 shadow-inner transition-colors duration-300 transform group-hover:scale-105">
                  <span role="img" aria-label={feature.title}>
                    {feature.icon}
                  </span>
                </div>

                {/* Subtitle / Badge */}
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-600 group-hover:text-gold-700">
                  {feature.subtitle}
                </span>

                {/* Title */}
                <h3 className="font-serif text-2xl font-bold text-forest-950 mt-1 mb-3 group-hover:text-forest-900 transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-forest-800/80 leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>

              {/* Highlights preview */}
              <div className="mt-6 pt-6 border-t border-cream-200/80">
                <ul className="space-y-2 mb-4">
                  {feature.highlights.slice(0, 2).map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-forest-900/90 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center text-xs font-semibold text-gold-600 group-hover:text-forest-900 transition-colors pt-1">
                  <span>Conocer más detalles</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Detail Modal / Drawer overlay */}
        {activeFeature && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/70 backdrop-blur-md animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-lg w-full p-8 border border-gold-400/40 shadow-2xl relative space-y-6">
              <button
                onClick={() => setActiveFeature(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-cream-100 hover:bg-cream-200 text-forest-900 flex items-center justify-center font-bold text-sm transition-colors"
              >
                ✕
              </button>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-forest-900 text-gold-300 flex items-center justify-center text-3xl shadow">
                  {activeFeature.icon}
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-gold-600 font-bold">
                    {activeFeature.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-forest-950">
                    {activeFeature.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-forest-800/90 leading-relaxed">
                {activeFeature.description}
              </p>

              <div className="space-y-2 bg-cream-50 p-4 rounded-2xl border border-cream-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900 mb-2">
                  Beneficios e instalaciones destacadas:
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {activeFeature.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs font-medium text-forest-900">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => {
                    setActiveFeature(null);
                    onOpenModal('inquiry');
                  }}
                  className="w-full py-3 rounded-full bg-forest-900 hover:bg-forest-950 text-cream-50 text-xs font-semibold uppercase tracking-wider transition-colors shadow"
                >
                  Solicitar Información sobre {activeFeature.title}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Banner callout for Welcome section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 sm:mt-20 rounded-3xl bg-forest-900 p-8 sm:p-12 text-cream-50 relative overflow-hidden shadow-2xl border border-gold-500/30 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Subtle background glow */}
          <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
              Membresía & Experiencias
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-cream-50">
              ¿Deseas conocer nuestras instalaciones en una visita guiada?
            </h3>
            <p className="text-sm sm:text-base text-cream-200/80 font-light">
              Agenda una cita personalizada con nuestro equipo de admisiones y vive la experiencia Club Campestre de primera mano.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
            <button
              onClick={() => onOpenModal('inquiry')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-forest-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-gold-400/30 hover:scale-105 transition-all duration-300"
              id="welcome-btn-agendar"
            >
              Agendar Visita Guiada
            </button>
            <button
              onClick={() => onOpenModal('bungalow')}
              className="w-full sm:w-auto px-6 py-4 rounded-full glass-panel text-cream-100 hover:text-white border border-gold-400/30 text-xs font-semibold uppercase tracking-wider transition-colors"
              id="welcome-btn-bungalow-modal"
            >
              Ver Bungalows
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
