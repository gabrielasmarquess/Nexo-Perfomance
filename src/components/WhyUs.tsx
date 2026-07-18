import React from 'react';
import { Target, Lightbulb, Code2, LineChart, Cpu, FileSpreadsheet, Eye, BarChart3 } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    {
      title: "Estratégia Personalizada",
      desc: "Adequamos cada campanha à realidade comercial e de público específica do seu nicho.",
      icon: Target,
      tag: "TARGETING"
    },
    {
      title: "Planejamento Antes do Investimento",
      desc: "Nenhum centavo é ativado sem antes de termos estruturado toda a estratégia lógica de funis.",
      icon: Lightbulb,
      tag: "MINDSET"
    },
    {
      title: "Configuração Técnica Especializada",
      desc: "Mapeamento rigoroso de cookies, APIs de conversão e rastreamento avançado contra perdas de dados.",
      icon: Code2,
      tag: "TECH STACK"
    },
    {
      title: "Monitoramento Contínuo",
      desc: "Análises e auditorias diárias para cortar desvios de orçamento e priorizar canais lucrativos.",
      icon: LineChart,
      tag: "METRICS"
    },
    {
      title: "Otimizações Frequentes",
      desc: "Testes A/B constantes em criativos, headlines e canais de distribuição de anúncios.",
      icon: Cpu,
      tag: "AUTO_TUNING"
    },
    {
      title: "Relatórios Claros",
      desc: "Dados consolidados de forma visual e direta. Você sabe o ROAS e o CPA exato sem complicação.",
      icon: FileSpreadsheet,
      tag: "ANALYTICS"
    },
    {
      title: "Atendimento Transparente",
      desc: "Sem falsas promessas de faturamento fácil. Falamos a realidade técnica com integridade técnica.",
      icon: Eye,
      tag: "HONESTY"
    },
    {
      title: "Melhoria Contínua",
      desc: "Foco integral no aprendizado da conta de anúncios para baratear custos e expandir resultados.",
      icon: BarChart3,
      tag: "EVOLUTION"
    }
  ];

  return (
    <section id="por-que-nexo" className="relative py-24 bg-brand-black border-t border-neutral-800 px-6">
      
      {/* Structural background alignment lines */}
      <div className="absolute inset-y-0 right-1/4 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-3 py-1 bg-neutral-800 text-[#0056D2] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
            RIGOR OPERACIONAL
          </span>
          <h2 className="text-4xl sm:text-6xl font-anton tracking-wider uppercase text-white">
            POR QUE ESCOLHER A <span className="text-[#0056D2]">NEXO</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#0056D2] mx-auto" />
          <p className="text-neutral-400 max-w-xl mx-auto font-sans text-xs sm:text-sm font-light">
            Nossa abordagem elimina o amadorismo e foca puramente em processos organizados de engenharia de anúncios.
          </p>
        </div>

        {/* Bento-style Grid of reasons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative bg-[#111111] border border-neutral-800 p-5 hover:border-[#0056D2] transition-all duration-300 rounded-sm flex flex-col justify-between min-h-[200px]"
              >
                {/* Tech tag decoration */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-neutral-500 tracking-widest uppercase">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[10px] text-[#FF5E00]/60 group-hover:text-[#FF5E00] transition-colors">
                    [{idx + 1}]
                  </span>
                </div>

                {/* Center / Bottom text */}
                <div className="mt-8 space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="text-[#0056D2] group-hover:text-[#FF5E00] transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold font-manrope text-white tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400 font-sans leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                {/* Subtle border accent */}
                <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0056D2] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
