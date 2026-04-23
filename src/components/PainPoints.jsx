import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Network, Battery, Zap, Brain, Waves, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const painPoints = [
  {
    icon: <Network className="w-8 h-8 text-primary" />,
    title: "Le nœud qui résiste",
    desc: "Tu as fait du travail sur toi. Tu analyses bien, tu as une vraie compréhension de toi-même. Mais quelque chose reste bloqué et tu sens que ça ne passera pas par la tête seule.",
    quote: "« J'ai beau prendre conscience, passer à l'action c'est autre chose. »"
  },
  {
    icon: <Battery className="w-8 h-8 text-primary" />,
    title: "L'atypique épuisé par ses propres ressources",
    desc: "TDAH, HPI, hypersensible, multipotentiel : tu as essayé des outils, des méthodes. Certaines marchent un temps. Rien ne tient vraiment parce que rien n'est pensé pour ton fonctionnement.",
    quote: "« J'arrive pas à débloquer ce nœud pour avancer plus vite. »"
  },
  {
    icon: <Brain className="w-8 h-8 text-primary" />,
    title: "La lucidité qui ne suffit pas",
    desc: "Tu te sais capable. Tu vois loin, tu analyses vite. Mais à certains moments, tes émotions brouillent tout et tu ne te fais plus confiance.",
    quote: "« Je suis tellement lucide et à la fois tellement envahi·e par ce que je ressens. »"
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "La question de la durée",
    desc: "Soit tu démarres et tu ne sais pas si tu vas tenir. Soit ça fait déjà plusieurs années que tu avances et tu sens que ta vitalité n'est plus là où elle était.",
    quote: "« Je me demande si je vais tenir dans la durée. »"
  },
  {
    icon: <Waves className="w-8 h-8 text-primary" />,
    title: "La richesse qui déborde",
    desc: "Tu passes d'un domaine à l'autre, tu vois des liens partout, tu as plusieurs projets en tête en même temps. Ce n'est pas un défaut mais sans cadre, ça disperse plus que ça ne propulse.",
    quote: "« J'ai tellement de richesse à transposer, je ne sais plus par où commencer. »"
  },
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: "Quelque chose coince, en toi",
    desc: "Pas dans le projet. En toi. Et aucune méthode n'a encore vraiment touché cet endroit-là.",
    quote: "« Je sais que je peux y arriver, j'ai juste besoin d'aller plus vite sans me perdre. »"
  }
];

export default function PainPoints() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animation supprimée temporairement pour garantir l'affichage
      // au cas où ScrollTrigger ne se déclenche pas correctement.
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="concept" className="py-24 px-8 md:px-20 relative z-10 w-full">
      <div className="max-w-6xl mx-auto border border-primary/20 bg-background/40 backdrop-blur-2xl rounded-3xl p-10 md:p-16 shadow-[0_0_50px_rgba(56,189,248,0.05)] relative overflow-hidden">
        
        {/* Glow Effects inside the panel */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/3"></div>

        <h2 className="text-4xl md:text-5xl font-serif text-accent mb-4 relative z-10">Tu te reconnais ?</h2>
        <p className="text-xl text-textMain font-light mb-12 relative z-10">Ce que tu portes en silence. Ces situations traversent beaucoup de porteurs de projets...</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {painPoints.map((point, i) => (
            <div key={i} className="pain-card bg-gradient-to-br from-[#0c243a] to-[#041a2f] rounded-2xl p-8 border border-primary/20 shadow-lg hover:border-primary/50 hover:shadow-[0_0_25px_rgba(56,189,248,0.2)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="mb-6 opacity-90 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
                  {point.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 text-textMain tracking-wide">{point.title}</h3>
                <p className="text-sm text-textMuted leading-relaxed mb-6 font-light">
                  {point.desc}
                </p>
              </div>
              <div className="bg-[#020b14]/50 p-4 rounded-xl border border-primary/10 relative">
                <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-primary/50 rounded-r-md"></div>
                <p className="text-xs text-textMain italic font-medium opacity-80 leading-relaxed pl-2">{point.quote}</p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
