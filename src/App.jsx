import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Profiles from './components/Profiles';
import Journey from './components/Journey';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CTA from './components/CTA';

export default function App() {
  return (
    <main className="min-h-screen bg-transparent relative w-full overflow-hidden font-sans text-textMain">
      <Navbar />
      <Hero />
      <PainPoints />
      <Journey />
      <Pricing />
      <Testimonials />
      <Profiles />
      <FAQ />
      <CTA />
    </main>
  );
}
