import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Scale, HeartHandshake } from 'lucide-react';

export const Philosophy: React.FC = () => {
  return (
    <section id="filosofia" className="py-24 md:py-32 bg-white relative scroll-mt-24 md:scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Problem - High Contrast Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24 items-start">
          <div className="md:col-span-5">
            <FadeIn>
              <span className="text-brand-bronze font-display text-4xl mb-4 block">01.</span>
              <h2 className="font-serif text-3xl md:text-5xl text-brand-black mb-8 leading-tight">
                El problema de la venta tradicional.
              </h2>
            </FadeIn>
          </div>
          <div className="md:col-span-7 pt-4">
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl font-light text-brand-black leading-relaxed mb-8">
                Tienes una oferta excelente y leads interesados, pero las llamadas se diluyen en un eterno <span className="italic font-serif">"me lo tengo que pensar"</span>.
              </p>
              <p className="text-brand-dark/60 leading-relaxed max-w-2xl">
                El enfoque agresivo quema a tu audiencia. La falta de estructura pierde ventas. 
                Estás desperdiciando energía en conversaciones que no llegan a puerto, o delegando en un equipo comercial que no entiende la esencia de tu marca premium.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeIn delay={0.2}>
            <div className="bg-brand-cream p-10 md:p-14 border-t-2 border-brand-bronze h-full hover:bg-white transition-colors duration-500 shadow-sm">
              <div className="bg-brand-bronze/10 w-12 h-12 flex items-center justify-center rounded-full mb-8">
                <Scale className="text-brand-bronze" size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-brand-black mb-4">Venta Consultiva</h3>
              <p className="text-brand-dark/70 font-light leading-relaxed">
                Me alejo del guion robótico. Realizo un diagnóstico profundo para entender si tu solución es realmente lo que el cliente necesita. Si hay fit, la venta es la consecuencia natural, no el objetivo forzado.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="bg-brand-black p-10 md:p-14 border-t-2 border-brand-dark text-stone-50 h-full shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-40 bg-brand-bronze/5 rounded-full blur-3xl group-hover:bg-brand-bronze/10 transition-colors duration-700"></div>
              <div className="relative z-10">
                <div className="bg-white/10 w-12 h-12 flex items-center justify-center rounded-full mb-8">
                  <HeartHandshake className="text-white" size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">Autoridad y Calma</h3>
                <p className="text-stone-300 font-light leading-relaxed">
                  Gestión de objeciones con elegancia. Transformo las dudas en seguridad. Represento a tu marca con la sofisticación que merece, asegurando que cada nuevo cliente entre convencido y comprometido.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  );
};