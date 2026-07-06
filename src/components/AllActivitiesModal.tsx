import React, { useState } from 'react';
import { X, Search, Calendar, MapPin, Clock, CheckCircle2, Sparkles, Filter, Phone, MessageSquare } from 'lucide-react';
import { CLUB_EXPERIENCES } from '../data/clubData';
import { ExperienceItem } from '../types';

interface AllActivitiesModalProps {
  isOpen: boolean;
  payload?: any;
  onClose: () => void;
  onOpenInquiry: () => void;
}

export const AllActivitiesModal: React.FC<AllActivitiesModalProps> = ({
  isOpen,
  payload,
  onClose,
  onOpenInquiry,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'Todas las Actividades' },
    { id: 'social', label: 'Eventos Sociales' },
    { id: 'deportes', label: 'Torneos Deportivos' },
    { id: 'infantil', label: 'Para Niños' },
    { id: 'piscina', label: 'Piscina & Spa' },
    { id: 'restaurante', label: 'Gastronomía' },
    { id: 'festivales', label: 'Festivales Familares' },
  ];

  const filteredExperiences = CLUB_EXPERIENCES.filter((exp) => {
    const matchesCategory = selectedCategory === 'all' || exp.category === selectedCategory;
    const matchesSearch =
      exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-forest-950/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-cream-50 rounded-3xl max-w-5xl w-full shadow-2xl border border-gold-400/40 overflow-hidden relative my-6">
        
        {/* Top Header Bar */}
        <div className="bg-forest-950 px-6 py-6 border-b border-gold-500/30 flex items-center justify-between text-cream-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-900 border border-gold-400/50 flex items-center justify-center text-gold-400 shadow">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                Guía de Experiencias & Agenda
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream-50">
                Todas las Actividades del Club
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-forest-900 text-cream-200 hover:text-white transition-colors"
            id="all-activities-modal-close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
          
          {/* Controls: Search + Categories */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-forest-900 text-gold-300 border border-gold-400/50 shadow'
                      : 'bg-white text-forest-900 hover:bg-cream-100 border border-cream-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64 shrink-0">
              <input
                type="text"
                placeholder="Buscar actividad..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white rounded-full border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
              />
              <Search className="w-4 h-4 text-forest-800/60 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Activity Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {filteredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-white rounded-2xl border border-cream-200 hover:border-gold-400/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container */}
                  <div className="h-44 relative overflow-hidden">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                    
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-forest-950/90 text-gold-300 text-[10px] font-bold uppercase tracking-wider rounded-full border border-gold-500/30 flex items-center gap-1">
                      <span>{exp.icon}</span>
                      <span>{exp.categoryLabel}</span>
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <h4 className="font-serif text-lg font-bold text-forest-950 group-hover:text-gold-700 transition-colors">
                      {exp.title}
                    </h4>

                    <p className="text-xs text-forest-800/80 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="pt-2 space-y-1.5 text-[11px] text-forest-900 font-medium">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span className="truncate">{exp.schedule}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span className="truncate">{exp.location}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-cream-200">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.highlights.map((h, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-full bg-cream-100 text-forest-900 text-[10px] font-medium border border-cream-200"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenInquiry();
                    }}
                    className="w-full py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 text-gold-300 font-semibold text-xs uppercase tracking-wider transition-colors shadow flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Consultar Horarios</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredExperiences.length === 0 && (
            <div className="text-center py-12 text-forest-800/70 text-sm">
              No se encontraron actividades que coincidan con la búsqueda.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
