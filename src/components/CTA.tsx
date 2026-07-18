import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageSquare, ExternalLink, Sparkles } from 'lucide-react';

export default function CTA() {
  const whatsappConversar = "https://wa.me/595994388524?text=Ol%C3%A1%20Nexo%20Performance%2C%20gostaria%20de%20falar%20com%20um%20especialista%20em%20tr%C3%A1fego%20pago.";
  const [responseTime, setResponseTime] = useState(4);

  useEffect(() => {
    // Generate a random response time between 2 and 7 minutes, updating periodically
    const interval = setInterval(() => {
      setResponseTime(Math.floor(Math.random() * 6) + 2);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-32 bg-brand-black border-t border-neutral-800 px-6 overflow-hidden flex flex-col justify-center items-center">
      
      {/* Industrial brutalist lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Extreme light glows */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#FF5E00]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center z-10 space-y-8 flex flex-col items-center">
        
        {/* Spark decoration */}
        <div className="inline-block px-3 py-1.5 bg-neutral-800 text-[#FF5E00] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
          UPGRADE SUA ESTRATÉGIA HOJE
        </div>

        {/* Huge Heading */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-anton tracking-wider uppercase leading-[0.95] text-white">
          SUA EMPRESA MERECE <br />
          UMA GESTÃO <span className="text-[#0056D2]">ESTRATÉGICA.</span>
        </h2>

        {/* Subtitle with High Density left-border style */}
        <div className="flex justify-center w-full max-w-2xl">
          <p className="text-neutral-400 font-sans text-sm sm:text-base font-light leading-relaxed text-left border-l-2 border-[#0056D2] pl-6">
            Cada campanha é planejada para utilizar seu investimento com organization, análise de dados e acompanhamento contínuo. Pare de perder dinheiro com anúncios desorganizados e dê o próximo passo profissional.
          </p>
        </div>

        {/* Main CTA button */}
        <div className="pt-4 w-full sm:w-auto">
          <a
            href={whatsappConversar}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto bg-[#FF5E00] text-black font-black px-12 py-5 text-xs font-mono uppercase tracking-widest hover:translate-x-1 transition-transform inline-flex items-center justify-center gap-3"
          >
            <MessageSquare className="w-5 h-5 shrink-0" />
            <span>FALAR NO WHATSAPP</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Direct number indicator */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 pt-8 text-xs font-mono text-neutral-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            Suporte Ativo: +595 994 388 524
          </span>
          <span className="hidden sm:inline-block text-neutral-800">|</span>
          <span>Tempo de resposta agora: ~{responseTime} {responseTime === 1 ? 'minuto' : 'minutos'}</span>
        </div>

      </div>
    </section>
  );
}
