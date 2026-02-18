import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { InlineWidget } from 'react-calendly';
import { ShieldCheck, Lock } from 'lucide-react';

export const Booking: React.FC = () => {
  return (
    <section id="contacto" className="py-24 bg-white relative scroll-mt-24 md:scroll-mt-32">
      {/* Top Gradient for transition */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-brand-cream to-white"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* SCARCITY BANNER */}
        <FadeIn direction="down" className="mb-12 flex justify-center">
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-brand-black text-brand-cream text-xs font-bold uppercase tracking-widest rounded-full shadow-lg">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                Agenda Noviembre: 90% Ocupada
            </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* LEFT: Copywriting (Biases) */}
            <div className="lg:sticky lg:top-24">
                <FadeIn>
                    <h2 className="font-serif text-4xl md:text-5xl text-brand-black mb-6 leading-tight">
                        ¿Cuánto te está costando <span className="text-brand-bronze italic">no contratarme?</span>
                    </h2>
                    
                    <p className="text-brand-dark/70 font-light text-lg mb-8 leading-relaxed">
                        Cada lead cualificado que sale de una llamada sin comprar es ingreso que estás regalando a tu competencia. 
                        <br/><br/>
                        No reserves una llamada para "charlar". 
                        Reserva esta auditoría estratégica <strong>solo si estás listo para escalar tu facturación en los próximos 30 días.</strong>
                    </p>

                    <div className="bg-brand-cream p-8 border-l-4 border-brand-bronze mb-8">
                        <h4 className="font-display text-brand-black mb-2 uppercase tracking-wide text-sm font-bold">Garantía de Selectividad</h4>
                        <p className="text-sm text-brand-dark/80 font-light">
                            Solo acepto 2 nuevos clientes por trimestre para mantener la calidad máxima. Si el calendario aparece bloqueado, por favor apúntate a la lista de espera.
                        </p>
                    </div>

                    <ul className="space-y-4 mb-8">
                        <li className="flex items-center gap-3 text-sm text-brand-dark/70">
                            <ShieldCheck size={18} className="text-brand-bronze" />
                            Confidencialidad absoluta de tus datos y métricas.
                        </li>
                        <li className="flex items-center gap-3 text-sm text-brand-dark/70">
                            <Lock size={18} className="text-brand-bronze" />
                            Sin presión de venta. Es un diagnóstico, no un pitch.
                        </li>
                    </ul>
                </FadeIn>
            </div>

            {/* RIGHT: Calendly (Action) */}
            <FadeIn delay={0.2} className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-bronze to-brand-black opacity-20 blur-lg rounded-sm"></div>
                <div className="bg-white p-2 shadow-2xl border border-brand-taupe/10 relative z-10 h-[650px] overflow-hidden">
                    {/* 
                        Framing: It's an "Application", not just a booking.
                        Using 'hideEventTypeDetails' focuses user on the time, assuming they already want it.
                    */}
                    <InlineWidget 
                        url="https://calendly.com/itshugo/demo-call" 
                        styles={{ height: '100%', width: '100%' }}
                        pageSettings={{
                            backgroundColor: 'ffffff',
                            hideEventTypeDetails: true, 
                            hideLandingPageDetails: true,
                            primaryColor: 'c9a66b',
                            textColor: '121212'
                        }}
                    />
                </div>
                <p className="text-center text-xs text-brand-taupe mt-4 uppercase tracking-widest">
                    Paso 1 de 2: Selección de Horario
                </p>
            </FadeIn>

        </div>
      </div>
    </section>
  );
};