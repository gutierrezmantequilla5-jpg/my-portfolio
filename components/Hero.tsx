import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-brand-cream">
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="order-2 md:order-1 md:col-span-7 pt-10 md:pt-0">
          <FadeIn delay={0.1}>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-brand-bronze"></div>
              <span className="block text-xs font-sans uppercase tracking-[0.25em] text-brand-taupe font-medium">
                Strategic Closer
              </span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-brand-black leading-[1.1] mb-8 tracking-tight">
              Transformo conversaciones <span className="text-brand-bronze italic font-light">estratégicas</span> en decisiones firmes.
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-brand-dark/80 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-lg border-l-2 border-brand-taupe/20 pl-6">
              Cierres consultivos para marcas high ticket que quieren escalar su facturación sin presión, sin desgaste y con absoluta elegancia.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#contacto" 
              onClick={(e) => scrollToSection(e, 'contacto')}
              className="px-10 py-4 bg-brand-bronze text-white text-xs font-semibold uppercase tracking-[0.15em] hover:bg-brand-black transition-colors duration-500 shadow-lg shadow-brand-bronze/20 text-center cursor-pointer"
            >
              Reservar Llamada
            </a>
            <a 
              href="#filosofia" 
              onClick={(e) => scrollToSection(e, 'filosofia')}
              className="px-10 py-4 border border-brand-black text-brand-black text-xs font-semibold uppercase tracking-[0.15em] hover:bg-brand-black hover:text-white transition-all duration-500 text-center cursor-pointer"
            >
              Mi Método
            </a>
          </FadeIn>
        </div>

        {/* Image Content */}
        <div className="order-1 md:order-2 md:col-span-5 relative h-[50vh] md:h-[75vh] w-full">
           <FadeIn delay={0.2} direction="left" className="h-full w-full">
            <div className="relative h-full w-full overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border border-white/20 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop" 
                alt="Alba Esquivel - Strategic Closer" 
                className="object-cover h-full w-full grayscale contrast-[1.1] hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            {/* Floating Element */}
            <div className="absolute -bottom-6 -left-6 bg-brand-black p-6 shadow-xl hidden md:block z-20">
              <p className="text-brand-cream font-display text-2xl tracking-widest">+500€</p>
              <p className="text-brand-taupe text-xs uppercase tracking-widest mt-1">Ticket Promedio</p>
            </div>
           </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block animate-bounce text-brand-bronze">
        <ArrowDown size={24} strokeWidth={1} />
      </div>
    </section>
  );
};