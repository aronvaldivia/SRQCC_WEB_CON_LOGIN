import React, { useState } from 'react';
import { X, Send, Phone, Mail, MessageSquare, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('membresia');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-cream-50 rounded-3xl max-w-lg w-full shadow-2xl border border-gold-400/40 overflow-hidden relative my-8">
        
        {/* Header Bar */}
        <div className="bg-forest-900 px-6 py-5 border-b border-gold-500/30 flex items-center justify-between text-cream-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-800 border border-gold-400/40 flex items-center justify-center text-gold-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                Atención Inmediata
              </span>
              <h3 className="font-serif text-xl font-bold text-cream-50">
                Consulta & Admisiones
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-forest-800 text-cream-200 hover:text-white transition-colors"
            id="inquiry-modal-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-forest-900 rounded-full text-gold-400 flex items-center justify-center mx-auto text-2xl shadow-xl">
                ✓
              </div>
              <h4 className="font-serif text-2xl font-bold text-forest-950">
                ¡Gracias por consultar!
              </h4>
              <p className="text-sm text-forest-800/80 max-w-sm mx-auto">
                Un ejecutivo de admisiones del Club Campestre se comunicará contigo al teléfono <strong>{phone}</strong> para brindarte la información solicitada.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full bg-forest-900 text-gold-300 text-xs font-semibold uppercase tracking-wider hover:bg-forest-950 transition-colors"
              >
                Cerrar Ventana
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs text-forest-800/80 leading-relaxed">
                Déjanos tus datos o escribe directamente a nuestro equipo para resolver tus dudas sobre membresías, alquiler de instalaciones o visitas de fin de semana.
              </p>

              {/* Quick WhatsApp / Phone Contacts */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://wa.me/51999999999?text=Hola%20Club%20Campestre,%20deseo%20mayor%20información"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 text-xs font-semibold flex items-center gap-2.5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                    WA
                  </div>
                  <div>
                    <p className="font-bold">WhatsApp Directo</p>
                    <p className="text-[10px] text-emerald-800">Respuesta inmediata</p>
                  </div>
                </a>

                <div className="p-3 rounded-2xl bg-cream-100 border border-cream-200 text-forest-950 text-xs font-semibold flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold">Central Telefónica</p>
                    <p className="text-[10px] text-forest-800">(01) 480-9200</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-forest-900 mb-1">
                    Motivo de Consulta
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 font-medium focus:outline-none focus:border-gold-500"
                  >
                    <option value="membresia">Información sobre Membresías Familiares</option>
                    <option value="visita">Agendar Visita Guiada</option>
                    <option value="bungalows">Alquiler de Bungalows y Hospedaje</option>
                    <option value="eventos">Organización de Eventos Privados</option>
                    <option value="otro">Otras consultas generales</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-forest-900 mb-1">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    placeholder="Tu nombre y apellido"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1">
                      Teléfono / Celular
                    </label>
                    <input
                      type="tel"
                      placeholder="999 000 000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest-900 mb-1">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      placeholder="correo@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-forest-900 mb-1">
                    Comentario o Mensaje (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Escribe brevemente tu consulta..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-cream-200 text-xs text-forest-950 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-forest-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-gold-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Consulta</span>
                </button>
              </form>
            </>
          )}

        </div>
      </div>
    </div>
  );
};
