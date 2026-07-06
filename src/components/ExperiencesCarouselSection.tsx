import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Calendar, MapPin, Clock } from 'lucide-react';
import { CLUB_EXPERIENCES } from '../data/clubData';
import { ExperienceItem, ModalType } from '../types';

interface ExperiencesCarouselSectionProps {
  onOpenModal: (type: ModalType, payload?: any) => void;
}

export const ExperiencesCarouselSection: React.FC<ExperiencesCarouselSectionProps> = ({ onOpenModal }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const totalItems = CLUB_EXPERIENCES.length;

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  // Auto-play timer that pauses on hover
  useEffect(() => {
    if (isAutoPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAutoPlaying, currentIndex]);

  // Helper to calculate relative position (-1, 0, 1, or hidden)
  const getCardOffset = (index: number) => {
    const diff = (index - currentIndex + totalItems) % totalItems;
    if (diff === 0) return 0; // Active Center
    if (diff === 1 || diff === -(totalItems - 1)) return 1; // Right side
    if (diff === totalItems - 1 || diff === -1) return -1; // Left side
    return 2; // Far away hidden
  };

  return (
    <section
      id="experiencias"
      className="relative py-24 sm:py-32 bg-cream-50 text-forest-950 overflow-hidden border-t border-cream-200/80"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-gold-400/10 via-forest-900/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Encabezado Required:
            - Texto superior: "VIVE GRANDES MOMENTOS"
            - Título principal: "Experiencias que nos unen"
            - Breve descripción centrada.
        */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-forest-900/10 text-forest-900 text-xs font-bold tracking-[0.2em] uppercase border border-gold-500/30"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>VIVE GRANDES MOMENTOS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-forest-950"
            id="experiences-title"
          >
            Experiencias que nos unen
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-forest-800/80 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Descubre una agenda dinámica repleta de torneos deportivos, eventos culturales, alta gastronomía y festivales familiares en un entorno 100% acogedor.
          </motion.p>
        </div>

        {/* Carrusel Coverflow 3D Container */}
        <div
          className="mt-16 relative py-8 px-2 flex items-center justify-center min-h-[480px] sm:min-h-[540px] select-none"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          
          {/* Left Navigation Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-6 lg:left-12 z-40 p-3.5 rounded-full bg-forest-950 text-gold-300 hover:text-white border border-gold-400/40 hover:border-gold-300 shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none"
            aria-label="Experiencia anterior"
            id="carousel-btn-prev"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-6 lg:right-12 z-40 p-3.5 rounded-full bg-forest-950 text-gold-300 hover:text-white border border-gold-400/40 hover:border-gold-300 shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none"
            aria-label="Siguiente experiencia"
            id="carousel-btn-next"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* 3D Coverflow Perspective Stage */}
          <div className="relative w-full max-w-5xl h-[420px] sm:h-[480px] flex items-center justify-center perspective-[1200px]">
            {CLUB_EXPERIENCES.map((exp, index) => {
              const offset = getCardOffset(index);
              if (offset === 2) return null; // Hide far cards for clean rendering

              const isCenter = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;

              return (
                <motion.div
                  key={exp.id}
                  onClick={() => {
                    if (isLeft) prevSlide();
                    if (isRight) nextSlide();
                    if (isCenter) onOpenModal('all-activities', { selectedId: exp.id });
                  }}
                  animate={{
                    x: isCenter ? '0%' : isLeft ? '-52%' : '52%',
                    scale: isCenter ? 1 : 0.82,
                    rotateY: isCenter ? 0 : isLeft ? 22 : -22,
                    z: isCenter ? 100 : -100,
                    opacity: isCenter ? 1 : 0.65,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 28,
                  }}
                  className={`absolute w-[290px] sm:w-[380px] md:w-[420px] h-[380px] sm:h-[440px] rounded-3xl overflow-hidden cursor-pointer shadow-xl transition-shadow duration-300 border ${
                    isCenter
                      ? 'border-gold-400 shadow-2xl shadow-forest-950/25 z-30'
                      : 'border-gold-500/20 shadow-lg z-10 hover:opacity-85'
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                  id={`carousel-card-${exp.id}`}
                >
                  {/* Card Background Image with hover zoom */}
                  <div className="relative w-full h-full overflow-hidden group">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                        isCenter ? 'group-hover:scale-110' : 'scale-100'
                      }`}
                    />

                    {/* Dark gradient overlay for typography readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-transparent" />
                    <div className="absolute inset-0 bg-forest-950/20 group-hover:bg-transparent transition-colors duration-300" />

                    {/* Top Category Badge */}
                    <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-forest-950/80 backdrop-blur-md border border-gold-400/40 text-gold-300 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow">
                        <span role="img" aria-label={exp.title}>{exp.icon}</span>
                        <span>{exp.categoryLabel}</span>
                      </span>
                    </div>

                    {/* Card Bottom Content */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 z-20 space-y-2 text-white">
                      
                      {/* Schedule quick pill */}
                      <div className="flex items-center gap-1.5 text-[11px] text-gold-300/90 font-medium">
                        <Clock className="w-3.5 h-3.5 text-gold-400" />
                        <span>{exp.schedule}</span>
                      </div>

                      {/* Card Title */}
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream-50 leading-tight group-hover:text-gold-200 transition-colors">
                        {exp.title}
                      </h3>

                      {/* Card Short Description */}
                      <p className="text-xs sm:text-sm text-cream-100/85 line-clamp-2 font-light leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Interactive indicator on central card */}
                      {isCenter && (
                        <div className="pt-2 flex items-center text-xs font-bold text-gold-400 group-hover:text-gold-300 transition-colors">
                          <span>Ver agenda completa</span>
                          <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Bottom Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {CLUB_EXPERIENCES.map((_, dotIdx) => {
            const isActive = dotIdx === currentIndex;
            return (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                  isActive
                    ? 'w-8 bg-gradient-to-r from-gold-300 to-gold-500 shadow-md'
                    : 'w-2.5 bg-forest-900/20 hover:bg-forest-900/40'
                }`}
                aria-label={`Ir a la diapositiva ${dotIdx + 1}`}
                id={`carousel-dot-${dotIdx}`}
              />
            );
          })}
        </div>

        {/* Botón inferior Required: "Ver todas las actividades"
            Al hacer clic te envía a la vista o modal con todas las actividades
        */}
        <div className="mt-12 text-center">
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => onOpenModal('all-activities')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-forest-950 hover:bg-forest-900 text-gold-300 hover:text-white border border-gold-400/40 hover:border-gold-300 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xl hover:shadow-gold-500/10 transition-all duration-300 group transform hover:-translate-y-0.5 focus:outline-none"
            id="btn-ver-todas-actividades"
          >
            <span>Ver todas las actividades</span>
            <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

      </div>
    </section>
  );
};
