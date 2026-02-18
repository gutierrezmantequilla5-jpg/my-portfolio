import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault(); // CRITICAL: Prevents URL change and connection errors
    setIsMobileMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Filosofía', id: 'filosofia' },
    { name: 'Servicios', id: 'servicios' },
    { name: 'Proceso', id: 'proceso' },
    { name: 'Sobre Mí', id: 'sobre-mi' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-brand-cream/95 backdrop-blur-md border-brand-taupe/20 py-4 shadow-sm'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-display text-2xl tracking-widest text-brand-black uppercase font-semibold cursor-pointer"
        >
          Alba Esquivel
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.id}`}
              onClick={(e) => scrollToSection(e, link.id)}
              className="text-xs uppercase tracking-[0.15em] font-medium text-brand-black/70 hover:text-brand-bronze transition-colors duration-300 cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={(e) => scrollToSection(e, 'contacto')}
            className="px-8 py-3 bg-brand-black text-brand-cream text-xs uppercase tracking-widest border border-brand-black hover:bg-transparent hover:text-brand-black transition-all duration-300 cursor-pointer"
          >
            Reservar Llamada
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-black"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-cream border-b border-brand-taupe/20 py-8 px-6 flex flex-col space-y-6 shadow-2xl h-screen">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.id}`}
              className="text-brand-black uppercase tracking-widest text-sm py-2 block border-b border-brand-taupe/10"
              onClick={(e) => scrollToSection(e, link.id)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contacto"
            className="block w-full text-center py-4 bg-brand-bronze text-white uppercase tracking-widest text-xs font-semibold mt-4"
            onClick={(e) => scrollToSection(e, 'contacto')}
          >
            Reservar Llamada
          </a>
        </div>
      )}
    </nav>
  );
};