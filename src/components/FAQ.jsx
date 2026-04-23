import React from 'react';
import angeleImg from '../assets/Angeleportrait.jpg';
import { Settings, Coins, CalendarDays, UserCheck, CheckCircle2, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      icon: <Settings className="w-6 h-6 text-black" />,
      q: "Comment fonctionne l'appel découverte ?",
      a: "Cet appel de 30 minutes sert à exposer tes objectifs, découvrir la méthode Nautilus et vérifier que c'est le bon moment pour toi. Aucun engagement à l'issue."
    },
    {
      icon: <Coins className="w-6 h-6 text-black" />,
      q: "Quels sont les modes de paiement ?",
      a: "Paiement sécurisé via Stripe, en une fois ou en deux à trois fois sans frais."
    },
    {
      icon: <CalendarDays className="w-6 h-6 text-black" />,
      q: "Où se déroulent les séances ?",
      a: "À Grenoble, dans un espace calme et chaleureux. Toutes les séances peuvent aussi se faire à distance via Zoom avec la même qualité d'accompagnement."
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-black" />,
      q: "Je n'ai qu'une idée, c'est pour moi ?",
      a: "Oui. La plongée Explorer est conçue pour ça : passer de l'idée à la clarté. Tu repars avec un cap précis et tes premières actions concrètes, même sans plan détaillé."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-black" />,
      q: "Tu es thérapeute/coach, c'est pour toi ?",
      a: "Tout à fait. Le Nautilus accueille volontiers ceux qui accompagnent les autres et qui ont besoin d'un espace pour avancer sur leur propre projet sans s'épuiser."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-black" />,
      q: "Dois-je tout remettre en question ?",
      a: "Non. Le Nautilus part de là où tu en es, avec ce que tu as déjà. On ne repart pas de zéro, on remet du mouvement dans ce qui est déjà là."
    }
  ];

  return (
    <section className="bg-[#051c2c] w-full mt-24">
      
      {/* SECTION A PROPOS */}
      <div className="max-w-4xl mx-auto pt-20 px-8 flex flex-col md:flex-row items-center gap-10">
        <div className="flex flex-col items-center flex-shrink-0">
          <div className="w-32 h-32 rounded-full border-[3px] border-primary p-1 overflow-hidden shadow-[0_0_20px_rgba(56,189,248,0.4)]">
             <img src={angeleImg} alt="Angèle Ravachol" className="w-full h-full object-cover rounded-full" />
          </div>
          <p className="mt-4 font-serif text-lg font-bold">Angèle</p>
        </div>

        <div>
          <h2 className="text-4xl font-serif text-accent mb-6">À propos d'Angèle</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-primary/90 text-black px-4 py-1.5 rounded-full text-sm font-medium">Body/Mind/Emotion</span>
            <span className="bg-primary/90 text-black px-4 py-1.5 rounded-full text-sm font-medium">Custom tools</span>
            <span className="bg-primary/90 text-black px-4 py-1.5 rounded-full text-sm font-medium">Neuroatypical friendly</span>
          </div>
          <p className="text-textMain font-light leading-relaxed">
            Passionnée par l'harmonie du corps et de l'esprit, Angèle propose des approches holistiques personnalisées pour le bien-être profond. Son expertise unique s'adapte à chacun, dans le respect de la diversité.
          </p>
        </div>
      </div>

      <div className="w-full h-1 bg-[#0a2f4c] mt-16 flex">
         <div className="w-1/5 border-r border-[#020b14]"></div>
         <div className="w-1/5 border-r border-[#020b14]"></div>
         <div className="w-1/5 border-r border-[#020b14]"></div>
         <div className="w-1/5 border-r border-[#020b14]"></div>
         <div className="w-1/5"></div>
      </div>

      {/* SECTION FAQ */}
      <div className="bg-[#08304b] py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif text-accent mb-12 text-center">Foire Aux Questions</h2>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i}>
                <div className="flex items-stretch bg-gradient-to-r from-[#0d2a45] to-[#124b6e] rounded-md overflow-hidden border border-primary/20 shadow-lg cursor-pointer">
                  <div className="w-14 bg-accent flex items-center justify-center flex-shrink-0">
                     {faq.icon}
                  </div>
                  <div className="px-6 py-4 flex-1 flex items-center">
                     <p className="font-bold text-white text-lg">{faq.q}</p>
                  </div>
                  <div className="w-14 bg-primary flex items-center justify-center flex-shrink-0">
                     <span className="text-black text-2xl font-bold">{'>'}</span>
                  </div>
                </div>
                <div className="px-14 py-4 text-textMain font-light text-sm">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </section>
  );
}
