import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Timeline from './components/Timeline';
import Inclusions from './components/Inclusions';
import Exclusions from './components/Exclusions';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import WhyUs from './components/WhyUs';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DiagnosticAssistant from './components/DiagnosticAssistant';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-black text-white relative font-sans">
      {/* Sticky Premium Header */}
      <Header />

      {/* Hero section containing the massive title, subtext and interactive Dashboard Mockup */}
      <Hero />

      {/* Section 2: O Que Fazemos */}
      <Services />

      {/* Section 3: Como Funciona */}
      <Timeline />

      {/* Section 4: O Que Está Incluso */}
      <Inclusions />

      {/* Section 5: O Que Não Está Incluso (Dark warning blocks) */}
      <Exclusions />

      {/* Section 6: Planos */}
      <Pricing />

      {/* Section 7: Perguntas Frequentes (FAQ Accordion) */}
      <FAQ />

      {/* Section 8: Por Que Escolher a Nexo Performance (Bento Grid) */}
      <WhyUs />

      {/* Section 9: Seção Final (CTA) */}
      <CTA />

      {/* Section 10: Rodapé */}
      <Footer />

      {/* Interactive Diagnostic Chat Bot Assistant Modal & Floating CTA */}
      <DiagnosticAssistant />
    </div>
  );
}
