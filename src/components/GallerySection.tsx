import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Camera, MapPin, ArrowRight, Eye, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clubData';
import { GalleryItem, ModalType } from '../types';

interface GallerySectionProps {
  onOpenModal: (type: ModalType, payload?: any) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'naturaleza', label: 'Naturaleza' },
    { id: 'deportes', label: 'Deportes' },
    { id: 'familia', label: 'Familia' },
    { id: 'eventos', label: 'Eventos' },
    { id: 'gastronomia', label: 'Gastronomía' },
  ];

  // Filter items based on active tab
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'todos') return true;
    if (item.isSpecialCard) return true; // Always display special CTA card
    return item.category === selectedCategory;
  });

  // Extract array of images only for lightbox
  const imageItems = GALLERY_ITEMS.filter((item) => !item.isSpecialCard && item.image);

  const openLightbox = (itemId: string) => {
    const idx = imageItems.findIndex((img) => img.id === itemId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const nextLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % imageItems.length);
    }
  };

  const prevLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + imageItems.length) % imageItems.length);
    }
  };

  return (
    <section
      id="galeria"
      className="relative py-24 sm:py-32 bg-cream-50 text-forest-950 overflow-hidden border-t border-cream-200/80"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-forest-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Encabezado Principal */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-forest-900/10 text-forest-900 text-xs font-bold tracking-[0.2em] uppercase border border-gold-500/30"
          >
            <Camera className="w-3.5 h-3.5 text-gold-600" />
            <span>VIDA EN EL CLUB</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-forest-950"
            id="gallery-title"
          >
            Momentos que inspiran
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-forest-800/80 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Una mirada íntima a las vivencias, sonrisas y paisajes inolvidables que definen cada día en Santa Rosa de Quives Country Club.
          </motion.p>
        </div>

        {/* Fila de Filtros por Categorías */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center justify-center gap-2 flex-wrap"
          id="gallery-filters"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none ${
                  isActive
                    ? 'bg-forest-950 text-gold-300 border border-gold-400/50 shadow-lg shadow-forest-950/20 scale-105'
                    : 'bg-white hover:bg-cream-100 text-forest-900 border border-cream-200/80 hover:border-gold-400/40 shadow-sm'
                }`}
                id={`filter-btn-${cat.id}`}
              >
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Grid tipo Bento (Pinterest Style) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-[240px] sm:auto-rows-[270px]"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              
              /* TARJETA ESPECIAL DESTACADA CON OVERLAY VERDE Y CTA */
              if (item.isSpecialCard) {
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className={`relative rounded-3xl overflow-hidden p-6 sm:p-8 bg-forest-950 border border-gold-400/40 shadow-2xl flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-500 ${item.colSpan || 'md:col-span-1'} ${item.rowSpan || 'md:row-span-1'}`}
                    id="special-bento-card"
                  >
                    {/* Background Pattern Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-forest-900 via-forest-950 to-black opacity-95 pointer-events-none" />
                    <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="relative z-10 space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-forest-900 border border-gold-400/50 flex items-center justify-center text-gold-300 shadow-inner group-hover:scale-110 transition-transform duration-300">
                        <Sparkles className="w-6 h-6" />
                      </div>

                      <span className="inline-block px-3 py-1 rounded-full bg-gold-400/10 text-gold-300 border border-gold-400/30 text-[10px] font-bold uppercase tracking-widest">
                        {item.specialTitle || 'Siente la Esencia Quives'}
                      </span>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream-50 leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-cream-100/80 font-light leading-relaxed">
                        {item.specialDescription}
                      </p>
                    </div>

                    <div className="relative z-10 pt-4">
                      <button
                        onClick={() => openLightbox(imageItems[0]?.id || 'gal-1')}
                        className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 text-forest-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-gold-400/20 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                        id="btn-ver-galeria-cta"
                      >
                        <span>{item.specialButtonText || 'Ver galería completa'}</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                );
              }

              /* TARJETAS REGULARES DE IMAGEN EN EL BENTO GRID */
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => openLightbox(item.id)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 group border border-cream-200/90 hover:border-gold-400/50 ${item.colSpan || 'col-span-1'} ${item.rowSpan || 'row-span-1'}`}
                  id={`bento-card-${item.id}`}
                >
                  {/* Imagen de Fondo */}
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Overlay for Readable Text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  {/* Top Category Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-forest-950/80 backdrop-blur-md border border-gold-400/30 text-gold-300 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                      {item.categoryLabel}
                    </span>
                  </div>

                  {/* Quick Expand Icon on Hover */}
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 rounded-full bg-forest-950/80 backdrop-blur-md text-gold-300 border border-gold-400/40">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Bottom Captions & Location */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 space-y-1.5 text-white transform group-hover:translate-y-0 transition-transform duration-300">
                    {item.location && (
                      <div className="flex items-center gap-1.5 text-[11px] text-gold-300 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{item.location}</span>
                      </div>
                    )}

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-cream-50 leading-tight group-hover:text-gold-200 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-cream-100/80 line-clamp-2 font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.caption}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Botón Inferior para Abrir Modal de Galería Completa */}
        <div className="text-center pt-4">
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={() => openLightbox(imageItems[0]?.id || 'gal-1')}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-forest-950 hover:bg-forest-900 text-gold-300 hover:text-white border border-gold-400/40 hover:border-gold-300 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xl hover:shadow-gold-500/10 transition-all duration-300 group focus:outline-none"
            id="btn-ver-galeria-bottom"
          >
            <Camera className="w-4 h-4 text-gold-400" />
            <span>Ver galería interactiva</span>
            <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && imageItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-forest-950/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            id="gallery-lightbox"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 z-50 p-3 rounded-full bg-forest-900/80 text-cream-100 hover:text-white hover:bg-forest-800 border border-gold-400/30 transition-colors"
              id="lightbox-close"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Button */}
            <button
              onClick={prevLightbox}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-forest-900/80 text-gold-300 hover:text-white border border-gold-400/40 shadow-xl hover:scale-110 transition-all"
              id="lightbox-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={nextLightbox}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-forest-900/80 text-gold-300 hover:text-white border border-gold-400/40 shadow-xl hover:scale-110 transition-all"
              id="lightbox-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Main Card Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full max-h-[85vh] flex flex-col md:flex-row bg-forest-950 border border-gold-400/40 rounded-3xl overflow-hidden shadow-2xl relative"
            >
              {/* Image Frame */}
              <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] sm:min-h-[450px]">
                <img
                  src={imageItems[lightboxIndex].image}
                  alt={imageItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[70vh] object-contain"
                />
              </div>

              {/* Sidebar Content Details */}
              <div className="w-full md:w-80 p-6 sm:p-8 bg-forest-900 text-cream-50 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gold-500/20 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-forest-950 border border-gold-400/30 text-gold-300 text-[10px] font-bold uppercase tracking-wider">
                      {imageItems[lightboxIndex].categoryLabel}
                    </span>
                    <span className="text-xs text-gold-400/80 font-mono">
                      {lightboxIndex + 1} / {imageItems.length}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-cream-50 leading-tight">
                    {imageItems[lightboxIndex].title}
                  </h3>

                  <p className="text-xs sm:text-sm text-cream-100/80 font-light leading-relaxed">
                    {imageItems[lightboxIndex].caption}
                  </p>

                  {imageItems[lightboxIndex].location && (
                    <div className="pt-2 flex items-center gap-2 text-xs text-gold-300 font-medium border-t border-forest-800">
                      <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                      <span>{imageItems[lightboxIndex].location}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-forest-800 flex items-center justify-between text-xs text-cream-200">
                  <span>Santa Rosa de Quives Country Club</span>
                  <Camera className="w-4 h-4 text-gold-400" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
