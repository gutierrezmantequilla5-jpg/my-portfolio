import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const Process: React.FC = () => {
  return (
    <section id="proceso" className="py-32 bg-brand-black text-brand-cream relative overflow-hidden scroll-mt-24 md:scroll-mt-32">
      {/* Decorative Lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-brand-dark/50"></div>
      <div className="absolute top-0 left-2/4 w-px h-full bg-brand-dark/50"></div>
      <div className="absolute top-0 left-3/4 w-px h-full bg-brand-dark/50"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-24">
          <span className="text-brand-bronze font-display text-sm tracking-[0.3em] uppercase block mb-4 font-bold">
            Onboarding Selectivo
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-white">
            Integración sin fricción.
          </h2>
          <p className="text-brand-taupe mt-6 max-w-xl mx-auto font-light">
            Mi sistema está diseñado para que tú te dediques a entregar valor, mientras yo me dedico a capturar valor.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            { 
              step: "01", 
              title: "Diagnóstico de Fit", 
              desc: "No acepto todos los proyectos. Verificamos que tu oferta convierte y que nuestros valores se alinean." 
            },
            { 
              step: "02", 
              title: "Inmersión Total", 
              desc: "En 72 horas absorbo tu comunicación, tu avatar y tu autoridad. Me convierto en tu voz." 
            },
            { 
              step: "03", 
              title: "Toma de Mando", 
              desc: "Asumo el calendario. Tu equipo agenda, yo cierro. Reportes diarios de cashflow y objeciones." 
            },
            { 
              step: "04", 
              title: "Optimización", 
              desc: "Los datos dictan la estrategia. Ajustamos el ángulo de venta para maximizar el LTV (Lifetime Value)." 
            }
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.15} className="relative group">
               <div className="border-l-2 border-brand-dark pl-6 group-hover:border-brand-bronze transition-colors duration-500 h-full">
                 <span className="text-5xl font-display text-brand-dark group-hover:text-brand-bronze transition-colors duration-500 block mb-4">
                   {item.step}
                 </span>
                 <h3 className="text-xl font-serif text-white mb-3 tracking-wide">
                   {item.title}
                 </h3>
                 <p className="text-brand-taupe/80 text-sm leading-relaxed font-light">
                   {item.desc}
                 </p>
               </div>
            </FadeIn>
          ))}
        </div>
        
        <FadeIn delay={0.6} className="mt-20 text-center">
            <p className="text-brand-taupe text-xs uppercase tracking-[0.2em]">
                Sistema probado en más de 20 nichos high ticket
            </p>
        </FadeIn>
      </div>
    </section>
  );
};