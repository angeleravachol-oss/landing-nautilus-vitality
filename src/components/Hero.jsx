import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import angeleImg from '../assets/Angeleportrait.jpg';

export default function Hero() {
  const mainRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 0.2
      });
      gsap.from('.hero-img', {
        y: 40,
        scale: 0.95,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.4
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={mainRef} className="relative min-h-[90vh] pt-40 pb-20 flex items-center px-6 md:px-12 z-10 w-full overflow-hidden">
      
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10 gap-16">
        
        <div className="w-full md:w-[55%]">
          <p className="hero-anim text-sm uppercase tracking-[0.22em] text-accent/82 font-medium mb-6">Le Parcours Vitalité</p>
          <h1 className="hero-anim text-[3.5rem] md:text-[5rem] font-serif font-medium leading-[1.05] tracking-[-0.03em] mb-10 text-white">
            Tu veux aller plus <br />
            loin en préservant <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70">ta vitalité</span>
          </h1>

          <div className="hero-anim flex flex-col sm:flex-row gap-5 items-center mt-12">
            <a href="#parcours" className="inline-flex items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#f0cb6a,#d9a544)] px-9 py-5 text-lg font-semibold text-[#0d2236] shadow-[0_22px_44px_rgba(217,165,68,0.26)] transition-transform duration-300 hover:-translate-y-0.5 w-full sm:w-auto">
              Je démarre mon immersion
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-[20px] border border-accent/30 bg-white/[0.02] backdrop-blur-md px-9 py-5 text-lg font-medium text-accent transition-all duration-300 hover:bg-white/[0.06] hover:-translate-y-0.5 w-full sm:w-auto">
              Appel découverte gratuit
            </a>
          </div>
          
          <div className="hero-anim mt-20 grid grid-cols-3 gap-8 pt-10 border-t border-white/10">
            <div>
              <p className="text-4xl font-serif text-accent mb-2 tracking-[-0.02em] drop-shadow-[0_0_15px_rgba(235,213,141,0.3)]">+60</p>
              <p className="text-xs text-slate-200/60 uppercase tracking-[0.1em] font-medium">Personnes accompagnées</p>
            </div>
            <div>
              <p className="text-4xl font-serif text-accent mb-2 tracking-[-0.02em] drop-shadow-[0_0_15px_rgba(235,213,141,0.3)]">+10</p>
              <p className="text-xs text-slate-200/60 uppercase tracking-[0.1em] font-medium">Outils à disposition</p>
            </div>
            <div>
              <p className="text-4xl font-serif text-accent mb-2 tracking-[-0.02em] drop-shadow-[0_0_15px_rgba(235,213,141,0.3)]">4</p>
              <p className="text-xs text-slate-200/60 uppercase tracking-[0.1em] font-medium">Plongées pour tenir</p>
            </div>
          </div>
        </div>

        <div className="hero-img w-full md:w-[45%] relative mt-16 md:mt-0">
          {/* Lueur dorée massive derrière */}
          <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,213,141,0.15),transparent_70%)] blur-[80px] pointer-events-none"></div>
          
          {/* Cadre Arche Premium */}
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-t-[200px] rounded-b-[40px] border border-white/15 bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.01))] p-3 shadow-[0_30px_100px_rgba(2,10,18,0.5)] backdrop-blur-3xl">
            <div className="relative h-full w-full overflow-hidden rounded-t-[188px] rounded-b-[32px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent)]">
              {/* Fallback color during image load */}
              <div className="absolute inset-0 bg-[#041120]/50"></div>
              
              <img 
                src={angeleImg} 
                alt="Angèle Ravachol" 
                className="relative z-10 h-[115%] w-full object-cover object-top drop-shadow-2xl opacity-90 transition-all duration-700 hover:scale-105" 
                style={{ objectPosition: 'center 10%' }}
              />
              {/* Voile dégradé noir en bas pour ancrer la photo */}
              <div className="absolute inset-x-0 bottom-0 z-20 h-1/2 bg-gradient-to-t from-[#041120] via-[#041120]/40 to-transparent"></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
