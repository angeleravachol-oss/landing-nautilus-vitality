import React from 'react';
import { Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Nautilus Essentiel",
      price: "750€",
      duration: "2 mois · soit 187€/séance",
      features: [
        "4 séances de 1h30",
        "Jauge de Vitalité incluse",
        "1 outil personnalisé adapté à ton objectif"
      ]
    },
    {
      name: "Nautilus Audacieux",
      price: "1100€",
      duration: "3 mois · soit 200€/séance",
      highlight: true,
      popular: "LE PLUS CHOISI",
      features: [
        "5 séances de 1h30",
        "3 navigations express à distance",
        "2 outils personnalisés adaptés à ton projet"
      ]
    },
    {
      name: "Nautilus Profond",
      price: "2000€",
      duration: "3 mois · soit 250€/séance",
      features: [
        "8 séances de 1h30",
        "3 navigations express à distance",
        "Suivi asynchrone audio et texte",
        "3 outils personnalisés",
        "Réponse sous 72h entre les séances"
      ]
    }
  ];

  return (
    <section id="tarifs" className="py-24 px-8 md:px-20 relative z-10 w-full bg-gradient-to-b from-transparent to-[#051c2c]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-serif text-accent mb-4 text-center drop-shadow-[0_0_10px_rgba(235,213,141,0.3)]">Tarifs</h2>
        <p className="text-lg text-textMain mb-16 text-center font-light">Choisis ton niveau d'immersion.</p>

        <div className="grid md:grid-cols-3 gap-6 items-stretch mb-8">
          {plans.map((plan, i) => (
            <div key={i} className={`relative p-10 rounded-2xl border backdrop-blur-xl transition-all duration-500 overflow-hidden text-center flex flex-col ${plan.highlight ? 'bg-black/40 border-accent shadow-[0_0_40px_rgba(235,213,141,0.25)] md:-mt-8 md:mb-8 scale-[1.02] z-10' : 'bg-[#082035]/80 border-primary/30 mt-0 hover:border-primary/50'}`}>
              
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#dca74d] to-[#e8c679] text-[#051320] px-6 py-1.5 rounded-b-xl text-xs font-bold tracking-wider">
                  {plan.popular}
                </div>
              )}
              
              <h3 className={`text-2xl font-serif mb-2 mt-4 ${plan.highlight ? 'text-accent' : 'text-accent'}`}>{plan.name}</h3>
              <p className="text-textMuted text-xs uppercase tracking-widest mb-6 opacity-80">{plan.duration}</p>
              <p className={`text-5xl font-bold mb-8 drop-shadow-md ${plan.highlight ? 'text-textMain' : 'text-textMain'}`}>{plan.price}</p>
              
              <ul className="space-y-4 mb-10 text-left flex-1 mx-auto w-full px-4">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 opacity-80 flex-shrink-0 shadow-[0_0_5px_cyan]"></div>
                    <span className="text-sm text-textMain font-light tracking-wide leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${plan.highlight ? 'bg-gradient-to-r from-[#dca74d] to-[#e8c679] text-[#051320] hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.3)]' : 'bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20'}`}>
                {plan.highlight ? 'Rejoindre ce parcours' : 'Sélectionner'}
              </button>
            </div>
          ))}
        </div>

        {/* Pricing Bottom Card */}
        <div className="w-full bg-gradient-to-r from-[#041a2f] to-[#0a2f4c] backdrop-blur-md border border-primary/40 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 relative overflow-hidden shadow-[0_0_30px_rgba(56,189,248,0.1)]">
          <div className="absolute right-0 top-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px]"></div>
          <div className="text-center md:text-right w-full md:w-1/2 relative z-10">
             <h3 className="text-3xl font-serif text-accent mb-2">Séance Diagnostic Vitalité</h3>
             <p className="text-xl text-textMain font-light mb-2">Porte d'entrée douce, 1 séance unique</p>
             <p className="text-5xl font-bold text-textMain mt-4 drop-shadow-lg">180€</p>
          </div>
          <div className="w-full md:w-1/2 relative z-10">
             <ul className="space-y-3">
               <li className="flex items-start gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                 <span className="text-textMain font-light">Pose d'un premier objectif.</span>
               </li>
               <li className="flex items-start gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                 <span className="text-textMain font-light">Diagnostic vitalité établi lors de la séance.</span>
               </li>
               <li className="flex items-start gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                 <span className="text-textMain font-light">Premières pistes concrètes pour avancer, sans engagement.</span>
               </li>
             </ul>
          </div>
        </div>
        
      </div>
    </section>
  );
}
