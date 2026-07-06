import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, KeyRound, UserCheck, ArrowRight, Lock, Sparkles, AlertCircle } from 'lucide-react';

interface AssociateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPayments: () => void;
}

export const AssociateModal: React.FC<AssociateModalProps> = ({ isOpen, onClose, onOpenPayments }) => {
  const [memberCode, setMemberCode] = useState('');
  const [password, setPassword] = useState('');
  const [isLogged, setIsLogged] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (memberCode.trim()) {
      setIsLogged(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-gold-400/40 overflow-hidden relative my-8">
        
        {/* Header Bar */}
        <div className="bg-forest-950 px-6 py-6 border-b border-gold-500/30 flex items-center justify-between text-cream-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-900 border border-gold-400/50 flex items-center justify-center text-gold-400 shadow">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                Zona Privada
              </span>
              <h3 className="font-serif text-xl font-bold text-cream-50">
                Portal de Asociados
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-forest-900 text-cream-200 hover:text-white transition-colors"
            id="associate-modal-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {isLogged ? (
            <div className="space-y-6">
              
              {/* Member ID Digital Badge */}
              <div className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 text-cream-50 p-6 rounded-2xl border border-gold-500/40 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/10 rounded-full blur-xl pointer-events-none" />
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                      Carnet Digital
                    </span>
                    <h4 className="font-serif text-lg font-bold text-cream-50">
                      Familia Valdivia
                    </h4>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-400/20 text-gold-300 text-[10px] font-bold uppercase tracking-wider border border-gold-400/30">
                    Socio Vitalicio
                  </span>
                </div>

                <div className="text-xs space-y-1 text-cream-200/80">
                  <p>Código: <strong className="text-gold-300">{memberCode || 'SOC-84920'}</strong></p>
                  <p>Estado de cuenta: <span className="text-emerald-400 font-medium">Al día</span></p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                  Gestión Rápida de Socio:
                </h4>

                <button
                  onClick={() => {
                    onClose();
                    onOpenPayments();
                  }}
                  className="w-full p-3.5 rounded-xl bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-950 text-xs font-semibold flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <CreditCard className="w-4 h-4 text-gold-600" />
                    <span>Pago de Cuotas y Mantenimiento</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-forest-900 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => alert('Módulo de Reserva de Canchas activado para socios.')}
                  className="w-full p-3.5 rounded-xl bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-950 text-xs font-semibold flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-gold-600" />
                    <span>Reserva Preferencial de Canchas & Parrillas</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-forest-900 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <button
                onClick={() => setIsLogged(false)}
                className="w-full py-2.5 text-center text-xs text-forest-800/70 hover:text-forest-950 font-medium"
              >
                Cerrar sesión de socio
              </button>

            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="p-3 bg-cream-100/80 rounded-xl border border-gold-500/20 flex items-start gap-2.5 text-xs text-forest-900">
                <Lock className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <p>
                  Ingreso exclusivo para miembros asociados al Club Campestre. Si olvidaste tu clave de acceso, contacta a atención al socio.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1">
                  Número de Asociado / DNI
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ej: SOC-40291 o 47582910"
                    value={memberCode}
                    onChange={(e) => setMemberCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-cream-50 rounded-xl border border-cream-200 text-xs text-forest-950 font-medium focus:outline-none focus:border-gold-500"
                    required
                  />
                  <UserCheck className="w-4 h-4 text-gold-600 absolute right-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest-900 mb-1">
                  Contraseña de Portal
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-cream-50 rounded-xl border border-cream-200 text-xs text-forest-950 font-medium focus:outline-none focus:border-gold-500"
                    required
                  />
                  <KeyRound className="w-4 h-4 text-gold-600 absolute right-3 top-3" />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 text-forest-800 cursor-pointer">
                  <input type="checkbox" className="rounded border-cream-300 text-gold-500 focus:ring-gold-400" />
                  <span>Recordar credencial</span>
                </label>
                <a href="#contacto" onClick={() => alert('Por favor acércate a la oficina de administración para restablecer tu clave.')} className="text-gold-700 hover:underline font-medium">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-forest-950 hover:bg-forest-900 text-gold-300 font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-forest-950/20 transition-all"
              >
                Ingresar al Portal de Socio
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
