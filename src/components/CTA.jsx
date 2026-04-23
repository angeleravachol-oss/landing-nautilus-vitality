import React from 'react';

export default function CTA() {
  return (
    <section className="py-32 px-8 md:px-20 bg-background border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 max-w-7xl mx-auto rounded-t-[4rem] blur-3xl opacity-50 mix-blend-screen pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold mb-8 text-textMain">Et si c'était le moment <br/><span className="text-accent font-serif italic">de prendre le large ?</span></h2>
        
        <p className="text-xl text-textMuted mb-12 shadow-sm">
          Un appel, 30 minutes, et tu confirmes que le parcours du Nautilus est fait pour toi.
        </p>
        
        <button className="relative overflow-hidden group bg-accent text-background px-10 py-5 rounded-full font-bold text-lg hover:scale-[1.03] transition-transform duration-500 mb-10 shadow-[0_0_40px_rgba(201,168,76,0.3)]">
          <span className="relative z-10">Réserver mon appel découverte gratuit</span>
          <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></div>
        </button>

        <div className="flex flex-col sm:flex-row justify-center gap-6 text-sm text-textMuted">
          <div className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
            Appel offert sans engagement
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
            Grenoble ou en visio
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
            Paiement en 2 à 3 fois sans frais
          </div>
        </div>
      </div>
    </section>
  );
}
