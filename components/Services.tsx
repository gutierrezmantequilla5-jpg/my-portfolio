import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { ArrowUpRight } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      title: "Cierre High Ticket",
      subtitle: "Implementación Directa",
      description: "No soy una teórica. Tomo las riendas de tu calendario y convierto leads tibios en clientes de alto valor. Mi tasa de cierre promedio supera el 35% en ofertas validadas.",
      highlight: "Revenue Share Model"
    },
    {
      title: "Auditoría de Fugas",
      subtitle: "Consultoría Estratégica",
      description: "Detecto dónde estás perdiendo dinero hoy. Analizo grabaciones, reviso tu CRM y te digo exactamente por qué tus leads dicen 'no' y cómo convertir ese 'no' en un pago inmediato.",
      highlight: "Diagnóstico Clínico"
    },
    {
      title: "Ingeniería de Guiones",
      subtitle: "Optimización de Activos",
      description: "El guion tradicional mata la venta premium. Diseño estructuras conversacionales fluidas que eliminan la resistencia del comprador antes de que siquiera aparezca.",
      highlight: "Persuasión Invisible"
    },
    {
      title: "Reactivación de Base",
      subtitle: "Cashflow Inmediato",
      description: "Esa lista de 'contactos muertos' es una mina de oro. Implemento campañas de reactivación para extraer liquidez inmediata de leads antiguos sin inversión publicitaria adicional.",
      highlight: "Retorno Infinito"
    }
  ];

  return (
    <section id="servicios" className="py-24 md:py-32 bg-white relative overflow-hidden scroll-mt-24 md:scroll-mt-32">
      {/* Background decoration representing growth */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-cream/50 -skew-x-12 transform translate-x-1/4 -z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <span className="text-brand-bronze font-display text-sm tracking-[0.3em] uppercase mb-4 block font-bold">
              El Ecosistema
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-black leading-tight">
              Deja de dejar dinero <br/> sobre la mesa.
            </h2>
          </div>
          <div className="lg:pl-10 border-l border-brand-bronze/30">
            <p className="text-brand-dark/70 font-light text-lg">
              Un closer promedio "atiende llamadas". <br/>
              <span className="font-medium text-brand-black">Yo construyo arquitecturas de facturación.</span>
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="group relative bg-white border border-brand-taupe/20 p-8 md:p-12 hover:border-brand-bronze transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 h-full flex flex-col justify-between">
                
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-brand-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-xs font-bold tracking-widest uppercase text-brand-bronze border border-brand-bronze/20 px-3 py-1 rounded-full group-hover:bg-brand-bronze group-hover:text-white transition-colors duration-300">
                      {service.subtitle}
                    </span>
                    <ArrowUpRight className="text-brand-taupe group-hover:text-brand-bronze transition-colors duration-300" />
                  </div>
                  
                  <h3 className="font-display text-2xl text-brand-black mb-4 group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-brand-dark/70 font-light leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-brand-taupe/10">
                  <span className="text-xs uppercase tracking-widest text-brand-black font-semibold opacity-50 group-hover:opacity-100 transition-opacity">
                    Impacto: {service.highlight}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};