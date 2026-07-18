import React from 'react';
import { Check, ClipboardList, Sliders, Shield, Terminal, Zap, FileText } from 'lucide-react';

export default function Inclusions() {
  const inclusions = [
    {
      title: "Diagnóstico do Negócio",
      icon: ClipboardList,
      desc: "Investigação estratégica inicial para blindagem técnica.",
      items: [
        "Análise do mercado & concorrentes",
        "Mapeamento de diferenciais competitivos",
        "Detecção de oportunidades rápidas",
        "Avaliação do histórico das contas"
      ],
      color: "border-brand-orange"
    },
    {
      title: "Planejamento",
      icon: Sliders,
      desc: "A fundação lógica das suas futuras campanhas.",
      items: [
        "Definição de objetivos claros",
        "Estudo de orçamento inteligente",
        "Definição de canais ideais",
        "Projeções de CAC & LTV teóricas"
      ],
      color: "border-brand-blue"
    },
    {
      title: "Estrutura da Conta",
      icon: Shield,
      desc: "Blindagem operacional completa e rastreamento.",
      items: [
        "Business Manager configurada",
        "Gerenciador de Anúncios otimizado",
        "Pixel Meta instalado corretamente",
        "Eventos de conversão e Públicos"
      ],
      color: "border-white/20"
    },
    {
      title: "Implementação",
      icon: Terminal,
      desc: "A configuração técnica precisa nos gerenciadores.",
      items: [
        "Configuração técnica de campanhas",
        "Organização limpa de conjuntos",
        "Segmentações frias, quentes & remarketing",
        "Orçamentos, objetivos & publicação"
      ],
      color: "border-brand-orange"
    },
    {
      title: "Gestão",
      icon: Zap,
      desc: "Escalonamento inteligente e segurança de dados.",
      items: [
        "Monitoramento diário minucioso",
        "Testes contínuos de criativos",
        "Otimização constante de lances",
        "Análise profunda de métricas"
      ],
      color: "border-brand-blue"
    },
    {
      title: "Relatórios",
      icon: FileText,
      desc: "Entendimento exato do destino de cada centavo.",
      items: [
        "Resultados líquidos e ROAS real",
        "Investimento total & cliques",
        "Indicadores como CTR, CPM e CPC",
        "Taxas de conversão detalhadas"
      ],
      color: "border-white/20"
    }
  ];

  return (
    <section id="o-que-esta-incluso" className="relative py-24 bg-brand-black border-t border-neutral-800 px-6">
      
      {/* Visual background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-neutral-800 text-[#0056D2] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
              ESPECIFICAÇÃO DE ESCOPO
            </span>
            <h2 className="text-4xl sm:text-6xl font-anton tracking-wider uppercase text-white leading-none">
              O QUE ESTÁ <br />
              <span className="text-[#0056D2]">INCLUSO</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#0056D2]" />
          </div>
          <p className="text-neutral-400 max-w-md font-sans text-xs sm:text-sm font-light leading-relaxed">
            Nossos entregáveis técnicos são definidos de ponta a ponta. Você sabe exatamente o que recebe, como funciona e qual o padrão de entrega esperado.
          </p>
        </div>

        {/* 3-Column Grid for Inclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inclusions.map((inc) => {
            const Icon = inc.icon;
            return (
              <div
                key={inc.title}
                className="group bg-[#111111] border border-neutral-800 p-6 rounded-sm hover:border-[#0056D2] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2.5 rounded-sm bg-neutral-900 border border-neutral-800 text-neutral-400 group-hover:text-[#0056D2] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold font-manrope text-white">
                      {inc.title}
                    </h3>
                  </div>

                  <p className="text-xs text-neutral-400 mb-6 font-sans">
                    {inc.desc}
                  </p>

                  <ul className="space-y-3">
                    {inc.items.map((item, idx) => (
                      <li key={idx} className="flex items-start text-xs text-neutral-300 font-sans font-light">
                        <Check className="w-4 h-4 text-[#FF5E00] shrink-0 mr-2.5 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-800 flex justify-between items-center text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                  <span>Módulo Ativo</span>
                  <span className="text-[#0056D2]">100% Coberto</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
