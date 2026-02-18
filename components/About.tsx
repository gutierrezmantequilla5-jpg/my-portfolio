import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const About: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-24 md:py-32 bg-brand-cream border-b border-brand-taupe/10 scroll-mt-24 md:scroll-mt-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        <div className="md:col-span-5 relative">
            <FadeIn>
                <div className="relative z-10 border border-brand-black p-2">
                    <img 
                    src="https://images.unsplash.com/photo-1554774853-719586f82d77?q=80&w=2070&auto=format&fit=crop" 
                    alt="Alba Esquivel" 
                    className="w-full h-auto grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                    />
                </div>
                {/* Gold Accent Box */}
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-brand-bronze z-0"></div>
                <div className="absolute -top-4 -right-4 w-full h-full border border-brand-taupe/30 z-0"></div>
            </FadeIn>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-black mb-8 leading-tight">
              No busco empleo. <br/>
              <span className="text-brand-bronze italic">Selecciono partners.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-6 text-brand-dark/80 font-light text-lg leading-relaxed">
            <p>
              La mayoría de los "closers" buscan desesperadamente llenar su agenda. <strong className="text-brand-black font-medium">Yo busco proteger la mía.</strong>
            </p>
            <p>
              Entiendo el riesgo que implica delegar tus ventas. Es tu dinero, tu reputación y tu marca en la línea de fuego. Por eso, no trabajo con volumen masivo ni con ofertas en las que no creo ciegamente.
            </p>
            <p className="border-l-2 border-brand-bronze pl-6 italic text-brand-black">
              "Si acepto trabajar contigo, es porque veo con claridad matemática que puedo multiplicar tu facturación actual. Si no lo veo, te lo diré en la primera llamada."
            </p>
            <p>
              Mi enfoque es simple: <strong>Integridad radical y resultados obscenos.</strong> No estoy aquí para ser una empleada más en tu nómina, sino el activo más rentable de tu balance anual.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="mt-12">
             <div className="flex items-center gap-6">
                 <div>
                     <p className="text-3xl font-display text-brand-black">35%+</p>
                     <p className="text-xs uppercase text-brand-taupe tracking-wider">Ratio de Cierre</p>
                 </div>
                 <div className="w-px h-10 bg-brand-taupe/30"></div>
                 <div>
                     <p className="text-3xl font-display text-brand-black">Top 1%</p>
                     <p className="text-xs uppercase text-brand-taupe tracking-wider">Performance</p>
                 </div>
             </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};