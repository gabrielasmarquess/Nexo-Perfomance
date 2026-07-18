import React from 'react';
import { motion } from 'motion/react';
import { Search, Compass, ShieldCheck, Cpu, Play, BarChart3, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      num: "01",
      title: "Diagnóstico",
      desc: "Análise profunda do cenário atual do seu negócio, identificando falhas críticas e oportunidades de rápido retorno em anúncios.",
      icon: Search,
      accent: "text-brand-orange"
    },
    {
      num: "02",
      title: "Planejamento",
      desc: "Definição clara da estratégia de investimento, canais adequados, metas de custo por aquisição (CPA) e projeções reais.",
      icon: Compass,
      accent: "text-brand-blue"
    },
    {
      num: "03",
      title: "Estrutura da Conta",
      desc: "Blindagem e estruturação profissional do Gerenciador de Negócios (BM), garantindo a correta atribuição de ativos e segurança.",
      icon: ShieldCheck,
      accent: "text-white"
    },
    {
      num: "04",
      title: "Implementação",
      desc: "Configuração técnica rigorosa de pixels, APIs de conversão, tags, públicos personalizados e publicação precisa das campanhas.",
      icon: Cpu,
      accent: "text-brand-orange"
    },
    {
      num: "05",
      title: "Gestão",
      desc: "Análise diária dos resultados, otimização de lances, rotação de criativos, testes de público e escalonamento seguro das verbas.",
      icon: Play,
      accent: "text-brand-blue"
    },
    {
      num: "06",
      title: "Relatórios",
      desc: "Acompanhamento transparente das métricas-chave do seu negócio de forma clara, sem termos técnicos desnecessários.",
      icon: BarChart3,
      accent: "text-white"
    }
  ];

  return (
    <section id="o-que-fazemos" className="relative py-24 bg-brand-black border-t border-neutral-800 px-6">
      
      {/* Background visual touches */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          
          {/* Left sticky column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <span className="inline-block px-3 py-1 bg-neutral-800 text-[#FF5E00] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
              FOCO EXCLUSIVO
            </span>
            <h2 className="text-4xl sm:text-6xl font-anton tracking-wider uppercase text-white leading-none">
              O QUE <br />
              <span className="text-[#0056D2]">FAZEMOS</span>
            </h2>
            <div className="w-20 h-[2px] bg-[#0056D2]" />
            <div className="border-l-2 border-[#0056D2] pl-6 space-y-4">
              <p className="text-white/70 font-sans text-sm sm:text-base leading-relaxed font-light">
                Na <span className="text-white font-semibold">NEXO Performance</span>, cuidamos exclusivamente da gestão estratégica de campanhas de anúncios.
              </p>
              <p className="text-neutral-400 font-sans text-xs sm:text-sm leading-relaxed font-light">
                Nosso trabalho é planejar, configurar, acompanhar e otimizar campanhas para que seu investimento seja utilizado da forma mais eficiente possível, sem distrações com outros serviços secundários.
              </p>
            </div>
            
            <div className="pt-4">
              <a 
                href="https://wa.me/595994388524?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20gostaria%20de%20entender%20melhor%20sobre%20a%20gest%C3%A3o%20exclusiva%20de%20tr%C3%A1fego%20pago."
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center space-x-2 text-xs font-mono text-[#FF5E00] hover:text-[#0056D2] transition-colors group"
              >
                <span>Fale com o estrategista responsável</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right grid cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.num}
                  className="group relative bg-[#111111] border border-neutral-800 hover:border-[#0056D2] p-6 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-3xl font-bold text-neutral-800 group-hover:text-[#0056D2]/30 transition-colors">
                      {svc.num}
                    </span>
                    <Icon className="w-5 h-5 text-neutral-400 opacity-60 group-hover:opacity-100 group-hover:text-[#FF5E00] transition-all" />
                  </div>

                  <div className="mt-8 space-y-2">
                    <h3 className="text-lg font-bold font-manrope text-white group-hover:text-[#0056D2] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed font-light">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
