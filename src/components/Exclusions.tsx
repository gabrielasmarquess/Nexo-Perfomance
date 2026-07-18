import React from 'react';
import { ShieldAlert, XCircle, Info, ArrowUpRight } from 'lucide-react';

export default function Exclusions() {
  const exclusions = [
    "Criação de artes",
    "Design gráfico",
    "Produção de vídeos",
    "Edição de vídeos",
    "Gestão de redes sociais",
    "Produção de conteúdo",
    "Copywriting",
    "Desenvolvimento de sites",
    "Landing Pages",
    "Atendimento aos clientes"
  ];

  return (
    <section id="exclusoes" className="relative py-20 bg-brand-black border-t border-neutral-800 px-6 overflow-hidden">
      
      {/* Industrial Warning Stripe Visual (Brutalist style) */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF5E00] via-yellow-650 to-[#FF5E00] opacity-40" />

      {/* Extreme dark backdrop */}
      <div className="max-w-4xl mx-auto relative bg-[#111111] border border-neutral-800 rounded-sm p-8 sm:p-12 shadow-2xl">
        {/* Glow behind the warning box */}
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#FF5E00]/5 rounded-full blur-[60px] pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left info column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block px-3 py-1 bg-neutral-800 text-[#FF5E00] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
              DIRETRIZES IMPORTANTES
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-anton tracking-wider uppercase text-white">
              O QUE <span className="text-[#FF5E00]">NÃO</span> ESTÁ INCLUSO
            </h2>
            
            <p className="text-xs sm:text-sm text-neutral-400 font-sans font-light leading-relaxed">
              Para garantir a excelência técnica absoluta, a <span className="text-white font-medium">NEXO Performance</span> se dedica exclusivamente à gestão estratégica e otimização técnica de campanhas. 
            </p>
            
            <p className="text-xs text-neutral-500 font-mono">
              *Os criativos (imagens, vídeos e textos) e páginas de destino devem ser fornecidos integralmente pelo contratante.
            </p>
          </div>

          {/* Right exclusions grid */}
          <div className="md:col-span-7 bg-[#151515] border border-neutral-800 rounded-sm p-6 relative">
            <span className="absolute top-3 right-3 font-mono text-[9px] text-neutral-600">ESCOPO LIMITADO</span>
            
            <h3 className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-6 flex items-center">
              <Info className="w-3.5 h-3.5 text-[#FF5E00] mr-1.5" />
              NÃO FAZEM PARTE DOS SERVIÇOS:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exclusions.map((item) => (
                <div key={item} className="flex items-center space-x-2 text-xs text-neutral-300 font-sans">
                  <XCircle className="w-4 h-4 text-red-500/80 shrink-0" />
                  <span className="font-light">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 bg-neutral-900/50 p-3 rounded-sm border border-neutral-850">
              <span className="text-[#FF5E00] font-bold">Foco no que importa:</span> Ao não nos dividirmos em design ou suporte de redes sociais, dedicamos 100% do nosso tempo intelectual na otimização e ROI da sua verba de anúncios.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
