import React from 'react';
import { ArrowUp, MessageSquare, Phone } from 'lucide-react';

export default function Footer() {
  const whatsappUrl = "https://wa.me/595994388524?text=Ol%C3%A1%20Nexo%20Performance%2C%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.";
  
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black border-t border-neutral-800 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        
        {/* Left Side branding */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <img 
              src="https://i.postimg.cc/fyrhWXvH/Captura-de-tela-2026-07-17-204821.png" 
              alt="NEXO PERFORMANCE" 
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs text-neutral-450 font-sans max-w-sm font-light">
            Especialistas em gestão estratégica e otimização técnica de campanhas de anúncios patrocinados.
          </p>
        </div>

        {/* Middle technical metadata / contact credentials */}
        <div className="font-mono text-xs">
          
          {/* WhatsApp Contacts */}
          <div className="space-y-1">
            <span className="text-neutral-500 uppercase tracking-widest text-[10px] block">// CONTATOS</span>
            <a 
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center space-x-1.5 text-neutral-300 hover:text-[#FF5E00] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF5E00]" />
              <span>+595 994 388 524</span>
            </a>
          </div>

        </div>

        {/* Scroll back button */}
        <button
          onClick={scrollToTop}
          className="p-3 bg-neutral-900 border border-neutral-800 hover:border-[#FF5E00] text-neutral-300 hover:text-[#FF5E00] transition-colors rounded-sm group focus:outline-none"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
        </button>

      </div>

      {/* Under footer details / Legal guidelines */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-neutral-850 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-neutral-550 uppercase tracking-wider">
        <span>© {new Date().getFullYear()} NEXO PERFORMANCE. Todos os direitos reservados.</span>
        <span>Código Técnico: NEXO-PERF-SYSTEMS-V2.0</span>
      </div>
    </footer>
  );
}
