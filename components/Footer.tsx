import React from 'react';
import { Linkedin, Mail, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-brand-taupe py-20 border-t border-brand-dark">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <h3 className="font-display text-2xl text-brand-cream tracking-widest uppercase mb-2">Alba Esquivel</h3>
          <p className="text-xs font-light tracking-[0.2em] uppercase opacity-70">Strategic High Ticket Closer</p>
        </div>

        <div className="flex space-x-8">
          {/* Prevent navigation on empty links to avoid errors */}
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-brand-bronze transition-colors duration-300"><Linkedin size={22} strokeWidth={1.5} /></a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-brand-bronze transition-colors duration-300"><Instagram size={22} strokeWidth={1.5} /></a>
          <a href="mailto:hola@albaesquivel.com" className="hover:text-brand-bronze transition-colors duration-300"><Mail size={22} strokeWidth={1.5} /></a>
        </div>

        <div className="text-center md:text-right text-xs font-light opacity-40">
          <p>&copy; {new Date().getFullYear()} Alba Esquivel.</p>
          <p className="mt-1">Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};