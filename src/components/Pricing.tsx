import React from 'react';
import { Check, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "START",
      badge: "Ideal para novos investidores",
      trialPrice: "R$ 2,99",
      trialPeriod: "Primeiros 15 dias",
      regularPrice: "R$ 697",
      regularPeriod: "mês",
      initialTotal: "R$ 699,99",
      features: [
        "Diagnóstico estratégico inicial",
        "Planejamento completo de mídia",
        "Estrutura profissional da conta (BM)",
        "Implementação técnica qualificada",
        "Gestão operacional contínua",
        "Relatórios transparentes de métricas"
      ],
      whatsappLink: "https://wa.me/595994388524?text=Ol%C3%A1%20Nexo%20Performance%2C%20tenho%20interesse%20no%20Plano%20START%20para%20minhas%20campanhas.",
      accent: false,
    },
    {
      name: "GROWTH",
      badge: "Recomendado para aceleração",
      trialPrice: "R$ 9,99",
      trialPeriod: "Primeiros 15 dias",
      regularPrice: "R$ 887",
      regularPeriod: "mês",
      initialTotal: "R$ 896,99",
      features: [
        "Inclui TODOS os serviços do Plano Start",
        "Consultor sênior de tráfego dedicado",
        "Otimizações de escala de alta performance",
        "Setup avançado de pixel & contingência",
        "Análise de concorrência profunda",
        "Suporte preferencial e prioridade operacional"
      ],
      whatsappLink: "https://wa.me/595994388524?text=Ol%C3%A1%20Nexo%20Performance%2C%20tenho%20interesse%20no%20Plano%20GROWTH%20para%20alavancar%20minhas%20campanhas.",
      accent: true,
    }
  ];

  return (
    <section id="planos" className="relative py-24 bg-brand-black border-t border-neutral-800 px-6">
      
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-3 py-1 bg-neutral-800 text-[#0056D2] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
            TABELA DE INVESTIMENTO
          </span>
          <h2 className="text-4xl sm:text-6xl font-anton tracking-wider uppercase text-white">
            NOSSOS <span className="text-[#FF5E00]">PLANOS</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#0056D2] mx-auto" />
          <p className="text-neutral-400 max-w-xl mx-auto font-sans text-xs sm:text-sm font-light">
            Estrutura de precificação SaaS clara, direta e transparente. Escolha o plano ideal para a fase atual de escala do seu negócio.
          </p>
        </div>

        {/* 2 Plans Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-12">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-sm p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                p.accent 
                  ? 'bg-[#111111] border-2 border-[#0056D2] shadow-[0_0_30px_rgba(0,86,210,0.1)]' 
                  : 'bg-[#111111] border border-neutral-800 hover:border-neutral-750'
              }`}
            >
              {p.accent && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF5E00] text-black font-mono text-[9px] font-bold tracking-widest px-3 py-1 border border-neutral-700 rounded-sm uppercase">
                  MAIS POPULAR / MAIOR ESCALA
                </span>
              )}

              {/* Top Details */}
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-anton tracking-wider text-white uppercase">{p.name}</h3>
                    <p className="text-xs text-neutral-400 mt-1 font-mono">{p.badge}</p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-1 bg-neutral-900 border border-neutral-800 rounded-sm text-neutral-400">
                    SaaS Engine
                  </span>
                </div>

                {/* Dual Pricing block */}
                <div className="my-8 py-6 border-y border-neutral-800 space-y-4">
                  {/* Trial price */}
                  <div>
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">Teste inicial ({p.trialPeriod}):</span>
                    <div className="flex items-baseline mt-1">
                      <span className="text-3xl sm:text-4xl font-anton text-[#FF5E00] tracking-wider">{p.trialPrice}</span>
                      <span className="text-xs text-neutral-500 font-mono ml-2">pelo período de teste</span>
                    </div>
                  </div>

                  {/* Regular price */}
                  <div>
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">Mensalidade Recorrente:</span>
                    <div className="flex items-baseline mt-1">
                      <span className="text-4xl sm:text-5xl font-anton text-white tracking-wider">{p.regularPrice}</span>
                      <span className="text-xs text-neutral-500 font-mono ml-1">/ {p.regularPeriod}</span>
                    </div>
                  </div>
                </div>

                {/* Features included */}
                <div className="space-y-4 mb-8">
                  <h4 className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">O QUE INCLUI:</h4>
                  <ul className="space-y-3.5">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-start text-xs text-neutral-300 font-light">
                        <Check className="w-4.5 h-4.5 text-[#FF5E00] shrink-0 mr-2.5 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action and Footer of the card */}
              <div className="space-y-4 pt-6 border-t border-neutral-800">
                <a
                  href={p.whatsappLink}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className={`group relative flex items-center justify-center w-full py-4 text-center font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 rounded-sm ${
                    p.accent 
                      ? 'bg-[#0056D2] hover:bg-blue-700 text-white' 
                      : 'bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700'
                  }`}
                >
                  CONTRATAR PLANO {p.name}
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </a>

                <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500">
                  <span>PAGAMENTO INICIAL</span>
                  <span className="text-neutral-400 font-bold">{p.initialTotal}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Warning Observation - explicitly requested */}
        <div className="bg-[#111111] border border-neutral-800 rounded-sm p-4 flex items-start space-x-3 max-w-3xl mx-auto">
          <HelpCircle className="w-5 h-5 text-[#FF5E00] shrink-0 mt-0.5" />
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            <strong className="text-white font-medium">Nota sobre o investimento:</strong> O investimento em anúncios é pago diretamente pelo contratante à Meta e não está incluso na mensalidade da gestão. A NEXO gerencia exclusivamente as decisões técnicas de compra de tráfego.
          </p>
        </div>

      </div>
    </section>
  );
}
