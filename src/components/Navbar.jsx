import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="absolute top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
      <div className={`flex items-center justify-between rounded-2xl border border-white/10 backdrop-blur-md px-8 py-4 transition-all duration-500 overflow-hidden relative ${scrolled ? 'bg-[#041a2f]/80 shadow-2xl' : 'bg-white/5'}`}>
        
        {/* Glow behind logo */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-32 bg-accent/20 blur-3xl rounded-full pointer-events-none"></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-32 bg-primary/10 blur-3xl rounded-full pointer-events-none"></div>

        <a href="#" className="relative z-10 font-serif text-2xl tracking-wide text-textMain">
          Nautilus Vitalité
        </a>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-medium relative z-10">
          <a href="#concept" className="text-textMain hover:text-primary transition-colors">Le Concept</a>
          <a href="#parcours" className="text-textMain hover:text-primary transition-colors">Le Parcours</a>
          <a href="#tarifs" className="text-textMain hover:text-primary transition-colors">Tarifs</a>
          <a href="#contact" className="text-textMain hover:text-primary transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}
