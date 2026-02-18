import React, { useState } from 'react';
import { FadeIn } from './ui/FadeIn';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-taupe/20 last:border-0">
      <button 
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`font-display font-medium tracking-wide text-lg text-brand-black transition-colors duration-300 ${isOpen ? 'text-brand-bronze' : 'group-hover:text-brand-dark'}`}>
          {question}
        </span>
        <span className={`text-brand-taupe transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-bronze' : ''}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </span>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-48 opacity-100 mb-8' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-brand-dark/70 font-light leading-relaxed pr-8 max-w-2xl text-base">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "¿Trabajas solo a comisión?",
      answer: "Para proyectos nuevos, requiero un Retainer (depósito de compromiso) + Comisión. Esto filtra a clientes que no confían en su propia oferta. Si tu embudo factura más de 20k/mes de forma estable, podemos negociar un modelo 100% variable tras el primer mes."
    },
    {
      question: "¿Por qué no contratar a un closer barato?",
      answer: "Porque lo barato sale caro. Un closer inexperto quema leads por los que pagaste mucho dinero en publicidad. Yo no soy un gasto, soy una inversión que se paga sola con la primera venta adicional que recupero para ti."
    },
    {
      question: "¿Necesito darte los leads?",
      answer: "Sí. Yo soy experta en conversión, no en generación de tráfico. Necesito un flujo constante de personas interesadas (agenda llena o leads cualificados) para poder operar mi magia."
    },
    {
      question: "¿Qué pasa si no vendes?",
      answer: "Si tu oferta está validada, eso no ocurre. Sin embargo, mi proceso de diagnóstico inicial es tan estricto que solo acepto proyectos donde tengo la certeza matemática de que puedo ser rentable para ambos."
    }
  ];

  return (
    <section className="py-24 bg-brand-cream border-t border-brand-taupe/10">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <span className="text-brand-bronze text-xs font-bold uppercase tracking-widest mb-2 block">Dudas Frecuentes</span>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-black">Despeja tus dudas antes de aplicar.</h2>
        </FadeIn>
        
        <FadeIn delay={0.2} className="bg-white px-8 py-4 shadow-xl border border-brand-taupe/5">
          <div className="space-y-2 divide-y-0">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} {...faq} />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.4} className="mt-12 text-center">
            <p className="text-brand-dark/60 font-light">¿Tienes otra pregunta?</p>
            <a href="mailto:hola@albaesquivel.com" className="text-brand-bronze font-medium underline underline-offset-4 hover:text-brand-black transition-colors">Envíame un correo directo</a>
        </FadeIn>
      </div>
    </section>
  );
};