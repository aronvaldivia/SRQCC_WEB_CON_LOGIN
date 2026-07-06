import React, { useState } from 'react';
import { X, Calendar, Users, Check, Sparkles, Phone, ArrowRight, BedDouble } from 'lucide-react';
import { BUNGALOWS } from '../data/clubData';
import { BungalowOption } from '../types';

interface BungalowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BungalowModal: React.FC<BungalowModalProps> = ({ isOpen, onClose }) => {
  const [selectedBungalow, setSelectedBungalow] = useState<BungalowOption>(BUNGALOWS[0]);
  const [checkIn, setCheckIn] = useState('2026-07-15');
  const [checkOut, setCheckOut] = useState('2026-07-17');
  const [guests, setGuests] = useState('4');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-forest-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-cream-50 rounded-3xl max-w-4xl w-full shadow-2xl border border-gold-400/40 overflow-hidden relative my-8">
        
        {/* Header Bar */}
        <div className="bg-forest-900 px-6 sm:px-8 py-5 border-b border-gold-500/30 flex items-center justify-between text-cream-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-800 border border-gold-400/40 flex items-center justify-center text-gold-400">
              <BedDouble className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream-50">
                Reserva & Consulta de Bungalows
              </h3>
              <p className="text-xs text-gold-300/80 font-light">
                Hospedaje de lujo y tranquilidad en plena naturaleza
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-forest-800 text-cream-200 hover:text-white transition-colors"
            id="bungalow-modal-close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-forest-900 rounded-full text-gold-400 flex items-center justify-center mx-auto text-2xl shadow-xl">
                ✓
              </div>
              <h4 className="font-serif text-2xl font-bold text-forest-950">
                ¡Solicitud Enviada con Éxito!
              </h4>
              <p className="text-sm text-forest-800/80 max-w-md mx-auto">
                Hemos recibido tu consulta para el <strong>{selectedBungalow.name}</strong> del {checkIn} al {checkOut}. Un asesor de recepción te contactará en breve para confirmar la disponibilidad preferencial.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full bg-forest-900 text-gold-300 text-xs font-semibold uppercase tracking-wider hover:bg-forest-950 transition-colors"
              >
                Volver al sitio
              </button>
            </div>
          ) : (
            <>
              {/* Bungalow Selector Cards */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-forest-900 mb-3">
                  Selecciona la categoría de bungalow:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {BUNGALOWS.map((b) => {
                    const isSelected = selectedBungalow.id === b.id;
                    return (
                      <div
                        key={b.id}
                        onClick={() => setSelectedBungalow(b)}
                        className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-forest-900 text-cream-50 border-gold-400 shadow-lg'
                            : 'bg-white text-forest-950 border-cream-200 hover:border-gold-300'
                        }`}
                      >
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-gold-300' : 'text-gold-600'}`}>
                            {b.capacity}
                          </span>
                          <h5 className="font-serif font-bold text-base mt-1 mb-2">
                            {b.name}
                          </h5>
                        </div>
                        <div className="pt-2 border-t border-gold-500/20 flex items-center justify-between text-xs font-semibold">
                          <span className={isSelected ? 'text-gold-300' : 'text-forest-900'}>
                            {b.pricePerNight}
                          </span>
                          {isSelected && <Sparkles className="w-4 h-4 text-gold-400" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Bungalow Detail Box */}
              <div className="bg-white rounded-2xl p-6 border border-cream-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 h-48 rounded-xl overflow-hidden relative">
                  <img
                    src={selectedBungalow.image}
                    alt={selectedBungalow.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 bg-forest-950/80 text-gold-300 text-xs font-medium rounded-full border border-gold-500/30">
                    Vista a la Naturaleza
                  </span>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <h4 className="font-serif text-xl font-bold text-forest-950">
                    {selectedBungalow.name}
                  </h4>
                  <p className="text-xs text-forest-800/80 leading-relaxed">
                    {selectedBungalow.description}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {selectedBungalow.features.map((feat, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-full bg-cream-100 text-forest-900 text-[11px] font-medium border border-cream-200 flex items-center gap-1"
                      >
                        <Check className="w-3 h-3 text-gold-600" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inquiry Form */}
              <form onSubmit={handleSubmit} className="bg-forest-900/5 p-6 rounded-2xl border border-gold-500/20 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-forest-900 mb-2">
                  Verificar Disponibilidad & Tarifas Preferenciales
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1">
                      Fecha de Ingreso (Check-in)
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 font-medium focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1">
                      Fecha de Salida (Check-out)
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 font-medium focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1">
                      Número de Huéspedes
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 font-medium focus:outline-none focus:border-gold-500"
                    >
                      <option value="2">2 Personas</option>
                      <option value="4">4 Personas</option>
                      <option value="6">6 Personas</option>
                      <option value="8+">8+ Personas (Familiar)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Teléfono o WhatsApp"
                    className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 text-forest-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-gold-500/20 transition-all"
                >
                  Enviar Consulta de Reserva
                </button>
              </form>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
