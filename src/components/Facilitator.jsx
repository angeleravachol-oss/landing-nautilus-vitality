import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import angeleImg from '../assets/Angeleportrait.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function Facilitator() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.facil-item', {
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1
      });
      gsap.from('.facil-img', {
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        scale: 0.95,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-32 px-8 md:px-20 bg-background relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="facil-img w-full md:w-5/12 relative rounded-[3rem] overflow-hidden aspect-[4/5] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5">
          <img src={angeleImg} alt="Angèle Ravachol" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>
        </div>
        <div className="w-full md:w-7/12">
          <p className="facil-item text-accent uppercase tracking-widest text-sm font-semibold mb-4">Ta facilitatrice</p>
          <h2 className="facil-item text-5xl md:text-7xl font-bold mb-4">Angèle Ravachol</h2>
          <h3 className="facil-item text-2xl md:text-3xl font-serif italic text-textMuted mb-10 pb-10 border-b border-surfaceHover">Facilitatrice en vitalité</h3>
          
          <p className="facil-item text-xl text-textMain mb-6 leading-relaxed">
            Je m'appelle Angèle. Je suis facilitatrice en vitalité et j'ai décidé d'accompagner l'humain autrement.
          </p>
          <p className="facil-item text-lg text-textMuted mb-10 leading-relaxed max-w-2xl">
            J'ai une affection particulière pour les neuroatypiques, les hypersensibles, les porteurs de projets qui fonctionnent autrement et que le monde standard n'accueille pas vraiment. Je travaille sur le corps, le mental et l'émotionnel, avec des jeux et des outils construits sur-mesure pour chaque parcours.
          </p>
          <p className="facil-item text-lg text-textMuted mb-10 leading-relaxed max-w-2xl">
            Plus de 60 personnes ont déjà embarqué. La plupart repartent avec suffisamment d'élan pour naviguer seuls dans leurs océans de l'entrepreneuriat.
          </p>

          <ul className="facil-item grid sm:grid-cols-2 gap-4">
            {[
              'Corps, mental et émotionnel',
              'Outils sur-mesure',
              'Neuroatypiques bienvenus',
              'Grenoble et distanciel'
            ].map((tag, i) => (
              <li key={i} className="flex items-center gap-3 text-textMain bg-surface p-4 rounded-2xl border border-white/5">
                <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0"></div>
                <span className="font-medium text-sm">{tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
