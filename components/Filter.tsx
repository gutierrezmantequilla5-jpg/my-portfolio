import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Check, X } from 'lucide-react';

export const Filter: React.FC = () => {
  return (
    <section className="py-24 bg-brand-cream border-y border-brand-taupe/10">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.2em] text-brand-bronze font-bold">Filtro de Cualificación</span>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-black mt-4">
            ¿Es esto para ti?
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-brand-taupe/20 transform -translate-x-1/2"></div>
          
          {/* For Whom */}
          <FadeIn direction="right" delay={0.2} className="space-y-8 md:pr-12">
            <h3 className="font-display text-sm tracking-widest text-brand-black mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-brand-bronze rounded-full"></span>
              SI ES PARA TI SI...
            </h3>
            <ul className="space-y-6">
              {[
                "Tienes una oferta validada y testimonios reales.",
                "Tu ticket promedio es superior a 500€.",
                "Valoras la integridad de tu marca por encima de la venta rápida.",
                "Buscas una partner estratégica, no solo una vendedora.",
                "Tienes flujo de leads constante (orgánico o ads)."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-brand-dark/80 font-light">
                  <Check size={18} className="text-brand-bronze mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Not For Whom */}
          <FadeIn direction="left" delay={0.4} className="space-y-8 md:pl-12">
             <h3 className="font-display text-sm tracking-widest text-brand-taupe mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-brand-taupe rounded-full"></span>
              NO ES PARA TI SI...
            </h3>
            <ul className="space-y-6">
              {[
                "Buscas técnicas de cierre agresivas o manipuladoras.",
                "Tu producto no entrega lo que promete.",
                "No tienes una estructura clara de entrega del servicio.",
                "Quieres resultados mágicos sin un sistema de captación.",
                "Buscas micro-gestionar cada palabra de la llamada."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-brand-taupe font-light">
                  <X size={18} className="text-brand-taupe/50 mt-1 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};