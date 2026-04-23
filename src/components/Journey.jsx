import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Lightbulb, Wrench, SunMedium } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const containerRef = useRef(null);

  const steps = [
    {
      icon: <Compass className="w-8 h-8 text-primary" />,
      title: "Explorer",
      desc: "On pose ce qui est là. Relevé de ta vitalité à l'instant T, identification des résistances invisibles, définition de ton objectif profond.",
      gain: "Tu sais exactement où tu en es et quelle trajectoire suivre."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      title: "Développer",
      desc: "Tes envies deviennent des actions. Jeux d'introspection, toile des plaisirs, jeu des quêtes.",
      gain: "Ton projet prend forme dans un plan qui respecte ton rythme, pas celui que tu penses devoir avoir."
    },
    {
      icon: <Wrench className="w-8 h-8 text-primary" />,
      title: "Construire",
      desc: "On teste, on ajuste, on consolide. Ateliers en séance, défis entre les séances, outils adaptés à ton fonctionnement.",
      gain: "Tu avances concrètement et ta vitalité se renforce à chaque séance."
    },
    {
      icon: <SunMedium className="w-8 h-8 text-primary" />,
      title: "Révéler",
      desc: "On aligne ton projet sur ce qui compte vraiment pour toi. Jeu des polarités, plan d'action ajusté à ton écologie interne, outils personnalisés.",
      gain: "L'engagement devient durable parce qu'il vient de toi."
    }
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.journey-item', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        },
        x: 50,
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: "power2.out"
      });
      
      // Line animation
      gsap.fromTo('.journey-line', 
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 40%",
            end: "bottom 80%",
            scrub: true
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="parcours" className="py-24 bg-transparent relative z-10 w-full text-textMain min-h-screen">
      <div className="max-w-4xl mx-auto px-8 mb-20 text-center">
        <h2 className="text-5xl md:text-6xl font-serif text-primary mb-4 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]">Le Parcours</h2>
        <p className="text-xl text-textMuted italic font-serif">Un accompagnement vivant, personnalisé</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-8 relative pb-20 mt-12">
        {/* Glowy Line */}
        <div className="absolute left-[46px] sm:left-[62px] md:left-[70px] top-8 bottom-32 w-1 bg-[#010b14] z-0 rounded-full"></div>
        <div className="journey-line absolute left-[46px] sm:left-[62px] md:left-[70px] top-8 bottom-32 w-1 bg-primary shadow-[0_0_20px_rgba(56,189,248,1)] z-0 rounded-full"></div>

        <div className="space-y-16 relative z-10">
          {steps.map((step, i) => (
            <div key={i} className="journey-item flex gap-8 md:gap-12">
              
              <div className="flex-shrink-0 relative">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] border-primary bg-[#010b14] flex items-center justify-center shadow-[0_0_25px_rgba(56,189,248,0.6)]">
                   {step.icon}
                </div>
              </div>

              <div className="pt-2 pb-6">
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">{step.title}</h3>
                <p className="text-base text-textMain leading-relaxed font-light mb-6">
                  {step.desc}
                </p>
                <div className="text-accent font-medium leading-snug">
                  <span className="font-bold">Gain : </span>{step.gain}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
