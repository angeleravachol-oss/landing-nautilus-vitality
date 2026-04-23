import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Profiles() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.profile-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 1,
        ease: 'power2.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-8 md:px-20 bg-surface">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-20 text-center">Ton parcours ne ressemble à aucun autre</h2>
        <div className="grid lg:grid-cols-3 gap-8">
          {[
            {
              title: "Les entrepreneurs et freelances qui portent trop",
              desc: "La tête tourne à plein régime, les décisions, les envies, les rêves s'accumulent et il devient difficile de savoir par où commencer. Tu avances, mais à quel prix."
            },
            {
              title: "Ceux qui franchissent un cap",
              desc: "Passage au 100% entrepreneuriat, premiers clients, envie d'aller plus loin. Le projet prend forme et tu sens qu'il te faut un cadre pour tenir dans la durée."
            },
            {
              title: "Les atypiques engagés dans l'humain",
              desc: "Tu fonctionnes autrement et tu le sais depuis longtemps. Ce que tu cherches c'est un accompagnement qui part vraiment de toi, pas une méthode de plus à essayer."
            }
          ].map((profile, i) => (
            <div key={i} className="profile-card relative overflow-hidden rounded-[2.5rem] bg-background border border-white/5 p-10 group cursor-default">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity duration-700 text-6xl font-serif italic text-accent pointer-events-none">
                0{i + 1}
              </div>
              <h3 className="text-2xl font-bold mb-6 w-3/4 text-textMain">{profile.title}</h3>
              <p className="text-textMuted leading-relaxed">
                {profile.desc}
              </p>
              <div className="absolute bottom-0 left-0 h-1 bg-accent w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
