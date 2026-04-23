import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const ref = useRef();

  const testimonials = [
    {
      name: "JL, CEO start-up technologique",
      text: "« Angèle est le guide qui m'accompagne à la découverte de mes océans intérieurs. Elle ne considère aucune technique comme la solution infaillible, elle les utilise toutes comme une boîte à outils... C'est une meilleure connaissance de moi-même qu'elle me propose. Mon expérience sera différente de celle des autres, mais cela vaut vraiment le coup d'essayer, c'est magique. »",
      highlight: true
    },
    {
      name: "AP, artiste musicienne",
      text: "« Il ne s'agit pas de trouver une manière de faire, mais MA manière de faire, celle avec laquelle je ressens un grand OUI intérieur. Grâce à sa compréhension intuitive, sa créativité et son approche joueuse, Angèle arrive à ce résultat. Et peut-être un soupçon de magie. »"
    },
    {
      name: "AB, en reconversion",
      text: "« J'ai rencontré Angèle à un moment difficile. Son écoute, son enthousiasme et sa vision du potentiel de chacun ont redynamisé plusieurs aspects de ma personne. Son accompagnement est un voyage riche d'expériences, extraordinaire tout en étant très accessible. »"
    },
    {
      name: "TL, entrepreneur",
      text: "« J'ai essayé plein d'outils, plein de méthodes. Je tournais en rond, je lâchais tout au bout de quelques semaines... Avec Angèle, quelque chose s'est mis en mouvement. Aujourd'hui j'ai apprivoisé mon TDAH. C'est devenu mon moteur. »"
    },
    {
      name: "Anonyme, grande sensible",
      text: "« Je suis quelqu'un qui ressent tout très fort. Pendant longtemps c'était plus un poids qu'une ressource. Avec Angèle j'ai appris à reconnaître ce qui m'anime vraiment... Je me fais confiance différemment maintenant. »"
    }
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.testi-item', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-32 px-8 md:px-20 bg-background text-textMain border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-4 text-center">Ils ont pris le large</p>
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">Ce qu'ils racontent</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {testimonials.map((t, i) => (
            <div key={i} className={`testi-item rounded-[2.5rem] p-8 border ${t.highlight ? 'bg-primary/10 border-primary/30 md:col-span-2 lg:col-span-2' : 'bg-surface border-white/5'}`}>
              <p className={`italic mb-6 leading-relaxed ${t.highlight ? 'text-xl' : 'text-textMuted'}`}>{t.text}</p>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${t.highlight ? 'bg-primary text-white' : 'bg-surfaceHover text-textMuted'}`}>
                  {t.name.substring(0,2)}
                </div>
                <p className="font-medium text-sm">{t.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center testi-item">
          <p className="text-xl text-textMuted leading-relaxed">
            La plupart des participant·es ressentent une baisse du stress dès la <strong className="text-textMain">première séance</strong>. À la <strong className="text-textMain">deuxième</strong>, c'est un vrai regain d'élan... À la <strong className="text-textMain">troisième</strong>, ils reviennent avec un projet plus solide. La <strong className="text-textMain">quatrième</strong>, c'est l'intégration durable.
          </p>
        </div>
      </div>
    </section>
  );
}
