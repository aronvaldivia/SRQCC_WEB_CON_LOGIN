import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, Info, Calendar, Phone, MapPin, Mail, Sparkles, Building2, FileText, CheckCircle2 } from 'lucide-react';
import { ModalType } from '../types';

interface InfoModalProps {
  isOpen: boolean;
  type: ModalType;
  payload?: any;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, type, payload, onClose }) => {
  const [activeTab, setActiveTab] = useState<'payments' | 'institucional' | 'eventos' | 'contacto'>(
    type === 'payments' ? 'payments' : (payload?.tab || 'institucional')
  );

  const [paymentAmount, setPaymentAmount] = useState('S/ 280.00');
  const [paymentDone, setPaymentDone] = useState(false);

  if (!isOpen || (type !== 'payments' && type !== 'info')) return null;

  const currentTab = type === 'payments' ? 'payments' : (payload?.tab || activeTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-cream-50 rounded-3xl max-w-2xl w-full shadow-2xl border border-gold-400/40 overflow-hidden relative my-8">
        
        {/* Modal Top Nav Bar Tabs */}
        <div className="bg-forest-900 px-6 py-4 border-b border-gold-500/30 flex items-center justify-between text-cream-50">
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('institucional')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-colors shrink-0 ${
                currentTab === 'institucional' ? 'bg-gold-400 text-forest-950' : 'text-cream-200 hover:text-white'
              }`}
            >
              Institucional
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-colors shrink-0 ${
                currentTab === 'payments' ? 'bg-gold-400 text-forest-950' : 'text-cream-200 hover:text-white'
              }`}
            >
              Pago en Línea
            </button>
            <button
              onClick={() => setActiveTab('eventos')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-colors shrink-0 ${
                currentTab === 'eventos' ? 'bg-gold-400 text-forest-950' : 'text-cream-200 hover:text-white'
              }`}
            >
              Eventos
            </button>
            <button
              onClick={() => setActiveTab('contacto')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-colors shrink-0 ${
                currentTab === 'contacto' ? 'bg-gold-400 text-forest-950' : 'text-cream-200 hover:text-white'
              }`}
            >
              Contacto
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-forest-800 text-cream-200 hover:text-white transition-colors shrink-0 ml-2"
            id="info-modal-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* TAB 1: PAGO EN LÍNEA */}
          {currentTab === 'payments' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    Plataforma Segura de Pago en Línea
                  </h3>
                  <p className="text-xs text-forest-800/80">
                    Paga tus cuotas de mantenimiento, reservas y membresía sin salir de casa.
                  </p>
                </div>
              </div>

              {paymentDone ? (
                <div className="text-center py-8 space-y-3 bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold shadow">
                    ✓
                  </div>
                  <h4 className="font-serif text-lg font-bold text-emerald-950">
                    ¡Pago Procesado Satisfactoriamente!
                  </h4>
                  <p className="text-xs text-emerald-900/80">
                    N° de Transacción: TRX-92840192. Se ha enviado el comprobante electrónico a tu correo registrado.
                  </p>
                  <button
                    onClick={() => setPaymentDone(false)}
                    className="mt-2 text-xs font-bold text-emerald-800 underline hover:text-emerald-950"
                  >
                    Realizar otro pago
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setPaymentDone(true);
                  }}
                  className="space-y-4 bg-white p-6 rounded-2xl border border-cream-200 shadow-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-forest-900 mb-1">
                        Código de Socio
                      </label>
                      <input
                        type="text"
                        placeholder="SOC-XXXXX"
                        className="w-full px-3 py-2 bg-cream-50 rounded-xl border border-cream-200 text-xs font-medium text-forest-950 focus:outline-none focus:border-gold-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest-900 mb-1">
                        Concepto de Pago
                      </label>
                      <select className="w-full px-3 py-2 bg-cream-50 rounded-xl border border-cream-200 text-xs font-medium text-forest-950 focus:outline-none focus:border-gold-500">
                        <option>Cuota de Mantenimiento Mensual (S/ 280.00)</option>
                        <option>Reserva de Bungalow (S/ 480.00)</option>
                        <option>Alquiler Cancha de Tenis Nocturna (S/ 45.00)</option>
                        <option>Pase de Invitado Especial (S/ 60.00)</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-3 bg-forest-950/5 rounded-xl border border-gold-500/20 text-xs flex justify-between items-center font-bold text-forest-950">
                    <span>Monto Total a Pagar:</span>
                    <span className="text-sm font-serif text-gold-700">{paymentAmount}</span>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-forest-900">
                      Tarjeta de Crédito / Débito
                    </label>
                    <input
                      type="text"
                      placeholder="4000 0000 0000 0000"
                      className="w-full px-3 py-2 bg-cream-50 rounded-xl border border-cream-200 text-xs font-medium text-forest-950 focus:outline-none focus:border-gold-500"
                      required
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full px-3 py-2 bg-cream-50 rounded-xl border border-cream-200 text-xs font-medium text-forest-950 focus:outline-none focus:border-gold-500"
                        required
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="w-full px-3 py-2 bg-cream-50 rounded-xl border border-cream-200 text-xs font-medium text-forest-950 focus:outline-none focus:border-gold-500"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-forest-900 hover:bg-forest-950 text-gold-300 font-bold text-xs uppercase tracking-wider transition-colors shadow"
                  >
                    Pagar con Pasarela Encriptada
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: INFORMACIÓN INSTITUCIONAL */}
          {currentTab === 'institucional' && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    Información Institucional
                  </h3>
                  <p className="text-xs text-forest-800/80">
                    Historia, visión y estatutos de nuestro Club Campestre.
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-cream-200 space-y-4 text-xs text-forest-800/90 leading-relaxed">
                <div>
                  <h4 className="font-serif text-sm font-bold text-forest-950 mb-1">
                    Nuestra Historia & Misión
                  </h4>
                  <p>
                    Fundado en 1985, Club Campestre nació con el propósito de crear un refugio natural para las familias que buscan desconectar del ritmo acelerado de la ciudad. Con más de 35 años de tradición, consolidamos una cultura de respeto ambiental, excelencia deportiva y fraternidad institucional.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-cream-50 rounded-xl border border-cream-200">
                    <h5 className="font-bold text-forest-950 mb-1">Misión</h5>
                    <p className="text-[11px]">
                      Ofrecer instalaciones deportivas y recreativas de primer nivel integradas armónicamente con la naturaleza.
                    </p>
                  </div>
                  <div className="p-3 bg-cream-50 rounded-xl border border-cream-200">
                    <h5 className="font-bold text-forest-950 mb-1">Visión</h5>
                    <p className="text-[11px]">
                      Ser reconocidos como el club campestre familiar líder en calidad de vida, sostenibilidad ambiental y servicio exclusivo.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-cream-200 flex items-center justify-between text-forest-900 font-semibold">
                  <span>Estatutos & Reglamento Interno PDF</span>
                  <button onClick={() => alert('Descargando Reglamento Interno (PDF)')} className="text-gold-700 hover:underline flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Descargar PDF</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EVENTOS */}
          {currentTab === 'eventos' && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    Calendario de Eventos & Actividades
                  </h3>
                  <p className="text-xs text-forest-800/80">
                    Descubre nuestras actividades socioculturales y deportivas de la temporada.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-white rounded-2xl border border-cream-200 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-600 tracking-wider">
                      Sábado 18 de Julio • 11:00 AM
                    </span>
                    <h4 className="font-serif font-bold text-sm text-forest-950">
                      Torneo Abierto de Tenis de Arcilla "Copa Primavera"
                    </h4>
                    <p className="text-xs text-forest-800/80 mt-0.5">
                      Categorías dobles e individuales para socios e invitados.
                    </p>
                  </div>
                  <button onClick={() => alert('Inscripción registrada')} className="px-3 py-1.5 rounded-full bg-forest-900 text-gold-300 text-[11px] font-bold shrink-0">
                    Inscribirse
                  </button>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-cream-200 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-600 tracking-wider">
                      Domingo 26 de Julio • 1:00 PM
                    </span>
                    <h4 className="font-serif font-bold text-sm text-forest-950">
                      Festival Gastronómico Campestre & Noche de Fogata
                    </h4>
                    <p className="text-xs text-forest-800/80 mt-0.5">
                      Parrilla en vivo, música acústica y actividades infantiles al aire libre.
                    </p>
                  </div>
                  <button onClick={() => alert('Reserva de mesa registrada')} className="px-3 py-1.5 rounded-full bg-forest-900 text-gold-300 text-[11px] font-bold shrink-0">
                    Reservar Mesa
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CONTACTO */}
          {currentTab === 'contacto' && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    Contacto & Ubicación
                  </h3>
                  <p className="text-xs text-forest-800/80">
                    Estamos esperándote a solo 35 minutos del centro de la ciudad.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-cream-200 space-y-2 text-xs text-forest-900">
                  <div className="flex items-center gap-2 font-bold text-forest-950">
                    <MapPin className="w-4 h-4 text-gold-600" />
                    <span>Ubicación Principal</span>
                  </div>
                  <p className="text-forest-800/80">
                    Av. Los Eucaliptos Km 24.5, Valle Campestre, Lima - Perú.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-cream-200 space-y-2 text-xs text-forest-900">
                  <div className="flex items-center gap-2 font-bold text-forest-950">
                    <Mail className="w-4 h-4 text-gold-600" />
                    <span>Canales Directos</span>
                  </div>
                  <p className="text-forest-800/80">
                    Atención: atencion@clubcampestre.pe<br />
                    Admisiones: informes@clubcampestre.pe
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
