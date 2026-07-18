import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Vocês criam as artes?",
      answer: "Não. Os criativos (imagens, vídeos e textos) devem ser fornecidos pelo cliente ou por um designer responsável. Nosso foco é 100% técnico e estratégico na gestão do tráfego."
    },
    {
      question: "Vocês administram Instagram?",
      answer: "Não. Nosso trabalho é exclusivamente a gestão das campanhas de anúncios patrocinados (Tráfego Pago). Não fazemos postagens orgânicas, atendimento de directs ou gestão de feed."
    },
    {
      question: "O valor dos anúncios está incluso?",
      answer: "Não. A verba destinada aos anúncios é paga diretamente pelo cliente à Meta (através de cartão de crédito, boleto ou PIX configurados na conta). O valor pago à NEXO é apenas pela prestação de serviço de gestão."
    },
    {
      question: "Existe fidelidade?",
      answer: "Não trabalhamos com contratos de fidelidade de longo prazo ou multas abusivas. Nossos contratos são de recorrência mensal, com renovação automática, podendo ser cancelados ou pausados a qualquer momento com aviso prévio simples de 15 dias."
    },
    {
      question: "Quando as campanhas começam?",
      answer: "Imediatamente após a contratação, recebimento dos materiais criativos de sua parte e conclusão das configurações de pixel e acesso à conta (processo que leva em média de 3 a 5 dias úteis)."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-brand-black border-t border-neutral-800 px-6">
      
      {/* Visual background lines */}
      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-3 py-1 bg-neutral-800 text-[#FF5E00] text-[10px] font-bold uppercase tracking-[0.2em] border border-neutral-700">
            SUPORTE E DUVIDAS
          </span>
          <h2 className="text-4xl sm:text-6xl font-anton tracking-wider uppercase text-white">
            PERGUNTAS <span className="text-[#0056D2]">FREQUENTES</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#0056D2] mx-auto" />
          <p className="text-neutral-400 max-w-xl mx-auto font-sans text-xs sm:text-sm font-light">
            Respostas diretas e sem enrolação sobre o escopo de atuação e políticas comerciais da NEXO.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#111111] border border-neutral-800 hover:border-[#0056D2] transition-all rounded-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none group"
                >
                  <span className="font-manrope text-sm sm:text-base font-bold text-white group-hover:text-[#0056D2] transition-colors">
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus Indicator */}
                  <div className="p-1.5 bg-neutral-900 border border-neutral-850 text-neutral-400 group-hover:text-[#FF5E00] transition-colors shrink-0 rounded-sm">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Answer Block with dynamic height/opacity */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-40 border-t border-neutral-800 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="px-6 py-5 text-xs sm:text-sm text-neutral-400 leading-relaxed font-light font-sans bg-black/10">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra Help block */}
        <div className="mt-12 text-center">
          <p className="text-xs text-neutral-500">
            Ainda tem dúvidas? Fale diretamente com o estrategista no WhatsApp.
          </p>
          <a
            href="https://wa.me/595994388524?text=Ol%C3%A1%2C%20gostaria%20de%20esclarecer%20algumas%20d%C3%BAvidas%20sobre%20a%20gest%C3%A3o%20de%20tr%C3%A1fego."
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center space-x-2 text-xs font-mono text-[#FF5E00] hover:text-[#0056D2] transition-colors mt-2"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Chamar no chat de suporte</span>
          </a>
        </div>

      </div>
    </section>
  );
}
