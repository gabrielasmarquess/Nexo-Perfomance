import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageSquare, ShieldCheck, Zap, Activity } from 'lucide-react';
import DashboardMockup from './DashboardMockup';

export default function Hero() {
  const whatsappDiagnostico = "https://wa.me/595994388524?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20diagn%C3%B3stico%20de%20tr%C3%A1fego%20pago%20com%20a%20Nexo%20Performance.";
  const whatsappConversar = "https://wa.me/595994388524?text=Ol%C3%A1%20Nexo%20Performance%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20tr%C3%A1fego%20pago.";

  return (
    <section className="relative min-h-screen pt-32 pb-24 flex flex-col items-center justify-center overflow-hidden bg-brand-black text-white px-6">
      
      {/* Industrial Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Dynamic Grid Dot Matrix Accents */}
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:10px_10px] hidden md:block" />
      <div className="absolute bottom-1/4 right-10 w-24 h-24 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] bg-[size:10px_10px] hidden md:block" />

      {/* Decorative Linear Line System (Brutalist style) */}
      <div className="absolute top-44 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-[400px] left-10 right-10 h-[1px] bg-white/5 hidden lg:block" />

      {/* Glow Backdrops */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto text-center z-10 space-y-8 flex flex-col items-center">
        
        {/* Upper Micro Tag */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-3 py-1.5 bg-neutral-800 text-[#FF5E00] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700"
        >
          EXCLUSIVO PARA TRÁFEGO PAGO
        </motion.div>

        {/* Hero Title - Giant and Anton font as requested */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-anton tracking-wider uppercase leading-[0.85] text-white"
          >
            GESTÃO DE <br />
            <span className="text-[#0056D2]">TRÁFEGO</span> <br />
            PAGO.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs sm:text-sm font-semibold tracking-wide text-neutral-300 flex items-center justify-center gap-2 mt-4"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse mr-1" />
            Atendimento online para empresas do Brasil 🇧🇷 e Paraguai 🇵🇾
          </motion.p>
        </div>

        {/* Subtitle with High Density left-border style */}
        <div className="flex justify-center w-full max-w-2xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-base sm:text-lg text-neutral-400 font-sans font-light leading-relaxed tracking-wide text-left border-l-2 border-[#0056D2] pl-6"
          >
            Estratégia para transformar investimento em anúncios em campanhas organizadas, monitoradas e continuamente otimizadas.
          </motion.p>
        </div>

        {/* Hero Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Primary CTA - High Density style */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-diagnostic'))}
            className="w-full sm:w-auto bg-[#FF5E00] text-black font-black px-8 py-4 text-xs font-mono uppercase tracking-widest hover:translate-x-1 transition-all inline-flex items-center justify-center gap-2 cursor-pointer border border-[#FF5E00]"
          >
            <span>SOLICITAR DIAGNÓSTICO</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {/* Secondary CTA */}
          <a
            href={whatsappConversar}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto bg-[#0056D2] hover:bg-blue-700 text-white font-bold px-8 py-4 text-xs font-mono uppercase tracking-widest transition-all inline-flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>FALAR NO WHATSAPP</span>
          </a>
        </motion.div>

        {/* Tech Badges / Micro Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-neutral-800 w-full max-w-4xl"
        >
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Canal de Foco</span>
            <span className="text-sm font-medium font-manrope text-white mt-1 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-brand-orange" /> Meta Ads (Facebook & Instagram)
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Nicho de Atuação</span>
            <span className="text-sm font-medium font-manrope text-white mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-blue" /> Gestão Exclusiva
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Monitoramento</span>
            <span className="text-sm font-medium font-manrope text-white mt-1 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-green-400" /> Otimizações Diárias
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Contratos</span>
            <span className="text-sm font-medium font-manrope text-white mt-1">
              Foco em Performance
            </span>
          </div>
        </motion.div>

        {/* Embed Dashboard Simulator - Scroll stopper feel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full pt-12"
        >
          <div className="text-center mb-6">
            <p className="text-xs font-mono text-white/40 uppercase tracking-widest">SIMULADOR INTERATIVO</p>
            <h2 className="text-xl md:text-2xl font-bold font-manrope text-white mt-1">
              Veja a diferença de uma conta bem gerida
            </h2>
          </div>
          <DashboardMockup />
        </motion.div>

      </div>
    </section>
  );
}
