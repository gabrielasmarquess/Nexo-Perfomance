import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, Search, Target, Map, ShieldAlert, CheckCircle2, RefreshCcw, Eye } from 'lucide-react';

export default function Timeline() {
  const steps = [
    {
      step: "01",
      title: "Diagnóstico do Negócio",
      desc: "Auditamos o histórico do seu pixel, públicos e anúncios anteriores para mapear erros ocultos.",
      icon: Search,
      color: "border-[#FF5E00] text-[#FF5E00]"
    },
    {
      step: "02",
      title: "Definição dos Objetivos",
      desc: "Alinhamos os alvos de faturamento, custo de aquisição aceitável (CPA) e métricas ideais.",
      icon: Target,
      color: "border-[#0056D2] text-[#0056D2]"
    },
    {
      step: "03",
      title: "Planejamento Estratégico",
      desc: "Desenhamos a estratégia de funis de anúncios, segmentações frias/quentes e rotação de verba.",
      icon: Map,
      color: "border-neutral-800 text-white"
    },
    {
      step: "04",
      title: "Estrutura da Conta",
      desc: "Configuração blindada das BMs da Meta, ativação de APIs robustas de conversão e pixel.",
      icon: ShieldAlert,
      color: "border-[#FF5E00] text-[#FF5E00]"
    },
    {
      step: "05",
      title: "Implementação",
      desc: "Lançamento oficial das campanhas estruturadas, segmentadas e divididas por objetivos técnicos.",
      icon: CheckCircle2,
      color: "border-[#0056D2] text-[#0056D2]"
    },
    {
      step: "06",
      title: "Gestão Contínua",
      desc: "Monitoramento diário focado no Custo por Lead, desligando anúncios fracos e elevando os vencedores.",
      icon: RefreshCcw,
      color: "border-neutral-800 text-white"
    },
    {
      step: "07",
      title: "Relatórios",
      desc: "Análise regular dos números reais gerados para tomar decisões inteligentes baseadas em fatos.",
      icon: Eye,
      color: "border-[#FF5E00] text-[#FF5E00]"
    }
  ];

  return (
    <section id="como-funciona" className="relative py-24 bg-brand-black border-t border-neutral-800 px-6">
      
      {/* Industrial grid element */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px)] bg-[size:6rem] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        
        {/* Header Block */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-3 py-1 bg-neutral-800 text-[#0056D2] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
            ARQUITETURA DE ESCALA
          </span>
          <h2 className="text-4xl sm:text-6xl font-anton tracking-wider uppercase text-white">
            COMO <span className="text-[#FF5E00]">FUNCIONA</span>
          </h2>
          <div className="w-24 h-[1px] bg-[#0056D2] mx-auto" />
          <p className="text-neutral-400 max-w-xl mx-auto font-sans text-xs sm:text-sm font-light">
            Passo a passo organizado para construir campanhas de anúncios previsíveis e de alta eficiência, sem amadorismo.
          </p>
        </div>

        {/* Timeline Grid layout with connecting arrows */}
        <div className="space-y-4">
          {steps.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={item.step} className="flex flex-col items-center">
                {/* Connector Arrow for steps above */}
                {index > 0 && (
                  <div className="flex flex-col items-center py-2">
                    <div className="w-[1px] h-8 bg-[#0056D2]/50" />
                    <ArrowDown className="w-4 h-4 text-[#0056D2] animate-bounce my-1" />
                    <div className="w-[1px] h-8 bg-[#0056D2]/50" />
                  </div>
                )}

                {/* Step Card - Industrial Style */}
                <div className="w-full max-w-3xl bg-[#111111] border border-neutral-800 p-5 sm:p-6 rounded-sm transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group">
                  <div className="flex items-center space-x-4">
                    {/* Circle Indicator */}
                    <div className="font-anton text-2xl sm:text-3xl text-neutral-800 group-hover:text-[#FF5E00] transition-colors shrink-0">
                      #{item.step}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold font-manrope text-white group-hover:text-white/90">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1 max-w-xl font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Icon side badge */}
                  <div className="p-2 bg-neutral-900 border border-neutral-800 rounded-sm text-neutral-400 group-hover:text-white transition-colors shrink-0 self-end sm:self-auto">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating background metrics element to emphasize SaaS concept */}
        <div className="mt-16 p-4 rounded-sm border border-neutral-800 bg-[#111111] max-w-md mx-auto text-center flex items-center justify-center space-x-3">
          <Flame className="w-5 h-5 text-[#FF5E00] shrink-0" />
          <span className="text-xs font-mono text-neutral-400">
            Foco 100% em ROI. Sem burocracia ou etapas desnecessárias.
          </span>
        </div>

      </div>
    </section>
  );
}
