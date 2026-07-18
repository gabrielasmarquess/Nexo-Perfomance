import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ArrowLeft, Bot, User, MessageSquare, Check, ArrowUpRight, ShieldAlert, Sparkles } from 'lucide-react';

interface Question {
  id: string;
  stage: string;
  stageNum: number;
  question: string;
  type: 'text' | 'select' | 'textarea';
  options?: string[];
  placeholder?: string;
  optional?: boolean;
}

const QUESTIONS: Question[] = [
  // ETAPA 1 — DADOS DA EMPRESA
  { id: 'empresa_nome', stage: 'Dados da Empresa', stageNum: 1, question: 'Qual é o nome da sua empresa?', type: 'text', placeholder: 'Ex: Minha Empresa LTDA' },
  { id: 'empresa_responsavel', stage: 'Dados da Empresa', stageNum: 1, question: 'Qual é o seu nome completo (responsável)?', type: 'text', placeholder: 'Ex: João Silva' },
  { id: 'empresa_whatsapp', stage: 'Dados da Empresa', stageNum: 1, question: 'Qual é o seu número de WhatsApp para contato?', type: 'text', placeholder: 'Ex: +55 (11) 99999-9999' },
  { id: 'empresa_email', stage: 'Dados da Empresa', stageNum: 1, question: 'Qual é o seu e-mail de contato?', type: 'text', placeholder: 'Ex: contato@empresa.com' },
  { id: 'empresa_cidade', stage: 'Dados da Empresa', stageNum: 1, question: 'Em qual cidade sua empresa está sediada?', type: 'text', placeholder: 'Ex: São Paulo' },
  { id: 'empresa_estado', stage: 'Dados da Empresa', stageNum: 1, question: 'Qual é o estado?', type: 'text', placeholder: 'Ex: SP' },
  { id: 'empresa_instagram', stage: 'Dados da Empresa', stageNum: 1, question: 'Qual é o Instagram comercial da empresa?', type: 'text', placeholder: 'Ex: @minhaempresa' },
  { id: 'empresa_site', stage: 'Dados da Empresa', stageNum: 1, question: 'Vocês possuem um site? (Se não possuir, digite "Não")', type: 'text', placeholder: 'Ex: www.minhaempresa.com ou Não' },
  { id: 'empresa_facebook', stage: 'Dados da Empresa', stageNum: 1, question: 'Possuem página no Facebook? (Se não possuir, digite "Não")', type: 'text', placeholder: 'Ex: fb.com/minhaempresa ou Não' },

  // ETAPA 2 — SOBRE O NEGÓCIO
  { id: 'negocio_descricao', stage: 'Sobre o Negócio', stageNum: 2, question: 'O que sua empresa faz? Explique de forma simples.', type: 'textarea', placeholder: 'Ex: Vendemos móveis sob medida para escritórios...' },
  { id: 'negocio_tempo', stage: 'Sobre o Negócio', stageNum: 2, question: 'Há quanto tempo sua empresa está no mercado?', type: 'text', placeholder: 'Ex: 2 anos, 6 meses, etc.' },
  { id: 'negocio_prioridade', stage: 'Sobre o Negócio', stageNum: 2, question: 'Quais produtos ou serviços são sua prioridade de venda atualmente?', type: 'textarea', placeholder: 'Ex: Nosso foco é a linha corporativa de sofás e mesas...' },
  { id: 'negocio_vender_mais', stage: 'Sobre o Negócio', stageNum: 2, question: 'Existe algum produto ou serviço específico que deseja vender mais que os outros?', type: 'textarea', placeholder: 'Ex: Sim, queremos tracionar a consultoria avançada...' },
  { id: 'negocio_atendimento', stage: 'Sobre o Negócio', stageNum: 2, question: 'Como é realizado o seu atendimento aos clientes atualmente?', type: 'select', options: ['Presencial', 'Online', 'Ambos'] },
  { id: 'negocio_regioes', stage: 'Sobre o Negócio', stageNum: 2, question: 'Quais cidades, estados ou regiões você atende?', type: 'text', placeholder: 'Ex: Todo o Brasil, apenas Grande São Paulo, etc.' },

  // ETAPA 3 — OBJETIVOS
  { id: 'objetivo_principal', stage: 'Objetivos', stageNum: 3, question: 'Qual é o principal objetivo ao anunciar tráfego pago hoje?', type: 'select', options: ['Gerar vendas', 'Receber mensagens', 'Conseguir mais orçamentos', 'Receber ligações', 'Divulgar produtos', 'Fortalecer a marca', 'Outro'] },
  { id: 'objetivo_outro', stage: 'Objetivos', stageNum: 3, question: 'Por favor, descreva qual é o seu outro objetivo principal:', type: 'text', placeholder: 'Descreva seu objetivo aqui...' },
  { id: 'objetivo_sucesso', stage: 'Objetivos', stageNum: 3, question: 'Como você saberá que essa campanha foi um sucesso absoluto para seu negócio?', type: 'textarea', placeholder: 'Ex: Se recebermos pelo menos 50 contatos qualificados de orçamento por mês...' },

  // ETAPA 4 — PÚBLICO
  { id: 'publico_quem', stage: 'Público-Alvo', stageNum: 4, question: 'Quem costuma comprar de você? Qual é a faixa etária do seu cliente ideal?', type: 'text', placeholder: 'Ex: Empresários de 30 a 50 anos, donas de casa...' },
  { id: 'publico_genero', stage: 'Público-Alvo', stageNum: 4, question: 'Qual é o gênero predominante dos seus compradores?', type: 'select', options: ['Homens', 'Mulheres', 'Ambos'] },
  { id: 'publico_regiao', stage: 'Público-Alvo', stageNum: 4, question: 'Onde esse público está concentrado geograficamente?', type: 'text', placeholder: 'Ex: Bairros nobres de Curitiba, todo o território nacional...' },
  { id: 'publico_problemas', stage: 'Público-Alvo', stageNum: 4, question: 'Quais problemas ou dores o seu produto ou serviço resolve para eles?', type: 'textarea', placeholder: 'Ex: Resolve a falta de tempo e a desorganização financeira...' },
  { id: 'publico_escolha', stage: 'Público-Alvo', stageNum: 4, question: 'Por que você acredita que seus clientes escolhem a sua empresa em vez de outras?', type: 'textarea', placeholder: 'Ex: Pelo nosso atendimento personalizado e agilidade na entrega...' },

  // ETAPA 5 — CONCORRÊNCIA
  { id: 'concorrentes_quem', stage: 'Concorrência', stageNum: 5, question: 'Quem você considera os seus principais concorrentes hoje?', type: 'text', placeholder: 'Ex: Empresa X, Empresa Y...' },
  { id: 'concorrentes_admira', stage: 'Concorrência', stageNum: 5, question: 'Existe alguma empresa (no seu segmento ou fora) que você admira muito?', type: 'text', placeholder: 'Ex: Apple, Marca Z, ou nenhuma...' },
  { id: 'concorrentes_atracao', stage: 'Concorrência', stageNum: 5, question: 'O que mais chama a sua atenção nessa empresa que você admira?', type: 'textarea', placeholder: 'Ex: A forma como eles se comunicam no Instagram...' },
  { id: 'concorrentes_diferencial', stage: 'Concorrência', stageNum: 5, question: 'Qual é o principal diferencial que torna sua empresa única?', type: 'textarea', placeholder: 'Ex: Oferecemos garantia estendida de 2 anos exclusiva...' },

  // ETAPA 6 — ANÚNCIOS
  { id: 'anuncios_ja_anunciou', stage: 'Histórico de Anúncios', stageNum: 6, question: 'Você já anunciou sua empresa de forma paga na internet antes?', type: 'select', options: ['Sim', 'Não'] },
  { id: 'anuncios_onde', stage: 'Histórico de Anúncios', stageNum: 6, question: 'Onde você costumava veicular esses anúncios?', type: 'select', options: ['Meta Ads (Instagram/Facebook)', 'Google Ads', 'TikTok', 'Vários canais', 'Outro'] },
  { id: 'anuncios_investimento', stage: 'Histórico de Anúncios', stageNum: 6, question: 'Aproximadamente quanto você investia por mês em mídia?', type: 'text', placeholder: 'Ex: R$ 1.000 por mês, R$ 5.000, etc.' },
  { id: 'anuncios_resultados', stage: 'Histórico de Anúncios', stageNum: 6, question: 'Considera que obteve bons resultados?', type: 'select', options: ['Sim, ótimos', 'Médios / Razoáveis', 'Não, ruins'] },
  { id: 'anuncios_funcionou', stage: 'Histórico de Anúncios', stageNum: 6, question: 'O que você sentiu que funcionou bem nessas campanhas anteriores?', type: 'textarea', placeholder: 'Ex: Campanha de mensagens no WhatsApp com criativos em vídeo...' },
  { id: 'anuncios_nao_funcionou', stage: 'Histórico de Anúncios', stageNum: 6, question: 'E o que você percebeu que NÃO funcionou?', type: 'textarea', placeholder: 'Ex: Campanha de tráfego direto para o site sem Pixel configurado...' },

  // ETAPA 7 — ESTRUTURA
  { id: 'estrutura_site', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'Sua empresa possui um Site próprio ativo?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },
  { id: 'estrutura_lp', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'Possui uma Landing Page de alta conversão?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },
  { id: 'estrutura_wa', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'Sua equipe utiliza o WhatsApp Business?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },
  { id: 'estrutura_bm', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'Vocês têm um Gerenciador de Negócios (Business Manager) da Meta estruturado?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },
  { id: 'estrutura_pixel', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'O Pixel da Meta está devidamente instalado no seu site?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },
  { id: 'estrutura_catalogo', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'Possui catálogo de produtos configurado no Facebook/Instagram?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },
  { id: 'estrutura_crm', stage: 'Estrutura Tecnológica', stageNum: 7, question: 'Vocês usam algum sistema de CRM (Ex: RD Station, HubSpot, ActiveCampaign)?', type: 'select', options: ['Sim', 'Não', 'Não sei'] },

  // ETAPA 8 — CRIATIVOS
  { id: 'criativos_responsavel', stage: 'Fornecimento de Criativos', stageNum: 8, question: 'Entendido! A NEXO Performance realiza exclusivamente a gestão de tráfego (não criamos peças de design ou posts). Quem ficará encarregado de fornecer os materiais como fotos, vídeos, artes, textos e identidade visual?', type: 'textarea', placeholder: 'Ex: Nossa equipe de design interna, nossa agência parceira, ou eu mesmo...' },

  // ETAPA 9 — INVESTIMENTO
  { id: 'investimento_valor', stage: 'Investimento em Mídia', stageNum: 9, question: 'Qual é o valor mensal pretendido de investimento direto em anúncios (pago à Meta)?', type: 'select', options: ['Até R$500', 'R$500 a R$1.000', 'R$1.000 a R$2.000', 'Acima de R$2.000'] },
  { id: 'investimento_data', stage: 'Investimento em Mídia', stageNum: 9, question: 'Existe alguma data específica ou prazo importante que você planeja para dar início às campanhas?', type: 'text', placeholder: 'Ex: Imediato, daqui a 15 dias, início do próximo mês...' },
  { id: 'investimento_preocupacao', stage: 'Investimento em Mídia', stageNum: 9, question: 'Qual é a sua maior preocupação ou receio em relação ao investimento em tráfego pago?', type: 'textarea', placeholder: 'Ex: Investir e não ter retorno de mensagens qualificadas...' },
  { id: 'investimento_info_extra', stage: 'Investimento em Mídia', stageNum: 9, question: 'Existe alguma informação adicional, detalhe ou observação sobre seu negócio que gostaria de acrescentar? (Opcional)', type: 'textarea', placeholder: 'Digite aqui qualquer ponto que achar importante... (ou clique em Enviar)', optional: true },
];

export default function DiagnosticAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [inputText, setInputText] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'bot' | 'user'; text: string; delay?: boolean }>>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [isSendingWhatsApp, setIsSendingWhatsApp] = useState(false);
  const [whatsappSent, setWhatsappSent] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };
    window.addEventListener('open-diagnostic', handleOpen);
    return () => window.removeEventListener('open-diagnostic', handleOpen);
  }, []);

  // Initialize chatbot
  useEffect(() => {
    if (isOpen && !isStarted && chatHistory.length === 0) {
      setChatHistory([
        {
          sender: 'bot',
          text: `Olá! 👋\n\nSeja bem-vindo à **NEXO Performance**.\n\nAntes de iniciarmos qualquer campanha, realizamos um diagnóstico para entender melhor o seu negócio.\n\nEsse processo leva cerca de **5 a 8 minutos** e nos ajuda a compreender seus objetivos, seu público e a estrutura atual da empresa.\n\nAo final, suas respostas serão encaminhadas para nossa equipe, que fará a análise e entrará em contato.\n\nVamos começar?`
        }
      ]);
    }
  }, [isOpen, isStarted]);

  // Autoscroll to bottom when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory]);

  const handleStart = () => {
    setIsStarted(true);
    setChatHistory(prev => [
      ...prev,
      { sender: 'user', text: 'Sim, vamos começar!' },
      { sender: 'bot', text: QUESTIONS[0].question }
    ]);
  };

  const handleAnswerSubmit = (value: string) => {
    const trimmedValue = value.trim();
    if (!trimmedValue && !QUESTIONS[currentIdx].optional) return;

    const finalAnswer = trimmedValue || 'Não informado';
    const currentQuestion = QUESTIONS[currentIdx];

    // Store response
    const updatedAnswers = { ...answers, [currentQuestion.id]: finalAnswer };
    setAnswers(updatedAnswers);

    // Update Chat History with User response
    setChatHistory(prev => [
      ...prev,
      { sender: 'user', text: finalAnswer }
    ]);

    setInputText('');

    // Determine the next index
    let nextIdx = currentIdx + 1;

    // Check branching logics
    // Rule: If "anuncios_ja_anunciou" is "Não", skip downstream past questions (Etapa 6 details)
    if (currentQuestion.id === 'anuncios_ja_anunciou' && finalAnswer === 'Não') {
      // Find the first index of Etapa 7 (estrutura_site)
      const nextStageIdx = QUESTIONS.findIndex(q => q.id === 'estrutura_site');
      if (nextStageIdx !== -1) {
        nextIdx = nextStageIdx;
      }
    }

    // Rule: If "objetivo_principal" is NOT "Outro", skip the "objetivo_outro" question
    if (currentQuestion.id === 'objetivo_principal' && finalAnswer !== 'Outro') {
      const nextStageIdx = QUESTIONS.findIndex(q => q.id === 'objetivo_sucesso');
      if (nextStageIdx !== -1) {
        nextIdx = nextStageIdx;
      }
    }

    if (nextIdx < QUESTIONS.length) {
      setCurrentIdx(nextIdx);
      // Let the bot ask the next question
      setTimeout(() => {
        setChatHistory(prev => [
          ...prev,
          { sender: 'bot', text: QUESTIONS[nextIdx].question }
        ]);
      }, 350);
    } else {
      // End of questions
      setIsFinished(true);
      setTimeout(() => {
        setChatHistory(prev => [
          ...prev,
          { sender: 'bot', text: `Excelente! Concluímos todas as perguntas do diagnóstico. 🎉\n\nAbaixo está o resumo das suas respostas estruturadas para o envio à equipe NEXO Performance:` }
        ]);
      }, 400);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAnswerSubmit(inputText);
    }
  };

  const currentQuestion = QUESTIONS[currentIdx];

  // Formatting variables for WhatsApp message
  const getStructuredSummaryText = () => {
    const getValue = (id: string) => answers[id] || 'Não informado';

    // Build the diagnostic block
    return `*DIAGNÓSTICO INICIAL - NEXO PERFORMANCE*

*EMPRESA:* ${getValue('empresa_nome')}
*RESPONSÁVEL:* ${getValue('empresa_responsavel')}
*CONTATO:* ${getValue('empresa_whatsapp')}
*E-MAIL:* ${getValue('empresa_email')}
*CIDADE:* ${getValue('empresa_cidade')}
*ESTADO:* ${getValue('empresa_estado')}
*INSTAGRAM:* ${getValue('empresa_instagram')}
*SITE:* ${getValue('empresa_site')}
*FACEBOOK:* ${getValue('empresa_facebook')}

*RESUMO DO NEGÓCIO:* ${getValue('negocio_descricao')}
*TEMPO NO MERCADO:* ${getValue('negocio_tempo')}
*PRODUTOS PRINCIPAIS:* ${getValue('negocio_prioridade')}
*DESEJA VENDER MAIS:* ${getValue('negocio_vender_mais')}
*TIPO ATENDIMENTO:* ${getValue('negocio_atendimento')}
*REGIÃO DE ATENDIMENTO:* ${getValue('negocio_regioes')}

*OBJETIVOS:* ${answers['objetivo_principal'] === 'Outro' ? getValue('objetivo_outro') : getValue('objetivo_principal')}
*META DE SUCESSO:* ${getValue('objetivo_sucesso')}

*PÚBLICO-ALVO:* ${getValue('publico_quem')}
*GÊNERO PÚBLICO:* ${getValue('publico_genero')}
*REGIÃO DO PÚBLICO:* ${getValue('publico_regiao')}
*PROBLEMAS RESOLVIDOS:* ${getValue('publico_problemas')}
*DIFERENCIAL DE ESCOLHA:* ${getValue('publico_escolha')}

*CONCORRENTES:* ${getValue('concorrentes_quem')}
*EMPRESA ADMIRADA:* ${getValue('concorrentes_admira')}
*O QUE CHAMA ATENÇÃO:* ${getValue('concorrentes_atracao')}
*DIFERENCIAL GERAL:* ${getValue('concorrentes_diferencial')}

*HISTÓRICO DE ANÚNCIOS:* ${getValue('anuncios_ja_anunciou')}
${answers['anuncios_ja_anunciou'] === 'Sim' ? `  - Onde anunciou: ${getValue('anuncios_onde')}
  - Quanto investia: ${getValue('anuncios_investimento')}
  - Resultados: ${getValue('anuncios_resultados')}
  - O que funcionou: ${getValue('anuncios_funcionou')}
  - O que não funcionou: ${getValue('anuncios_nao_funcionou')}` : ''}

*ESTRUTURA ATUAL:*
  - Site Próprio: ${getValue('estrutura_site')}
  - Landing Page: ${getValue('estrutura_lp')}
  - WhatsApp Business: ${getValue('estrutura_wa')}
  - Business Manager: ${getValue('estrutura_bm')}
  - Pixel Meta: ${getValue('estrutura_pixel')}
  - Catálogo de Produtos: ${getValue('estrutura_catalogo')}
  - CRM: ${getValue('estrutura_crm')}

*CRIATIVOS DISPONÍVEIS:* ${getValue('criativos_responsavel')}

*ORÇAMENTO PRETENDIDO:* ${getValue('investimento_valor')}
*DATA PARA INÍCIO:* ${getValue('investimento_data')}
*MAIOR PREOCUPAÇÃO:* ${getValue('investimento_preocupacao')}
*OBSERVAÇÕES FINAIS:* ${getValue('investimento_info_extra')}`;
  };

  const handleSendWhatsApp = () => {
    setIsSendingWhatsApp(true);
    const summary = getStructuredSummaryText();
    const encodedText = encodeURIComponent(summary);
    const whatsappUrl = `https://wa.me/595994388524?text=${encodedText}`;

    // Open link
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setWhatsappSent(true);
      setIsSendingWhatsApp(false);
      // Final bot message
      setChatHistory(prev => [
        ...prev,
        {
          sender: 'bot',
          text: `Seu diagnóstico foi enviado com sucesso para nossa equipe. Em breve entraremos em contato.\n\nObrigado por concluir o diagnóstico.\n\nRecebemos todas as informações necessárias para realizar uma análise inicial.\n\nNossa equipe avaliará suas respostas e entrará em contato em breve para apresentar as próximas etapas.`
        }
      ]);
    }, 1200);
  };

  const getProgressPercentage = () => {
    if (!isStarted) return 0;
    if (isFinished) return 100;
    return Math.round((currentIdx / QUESTIONS.length) * 100);
  };

  return (
    <>
      {/* Floating trigger button in bottom right corner */}
      <motion.button
        id="floating-diagnostic-btn"
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 bg-[#FF5E00] text-black px-5 py-4 rounded-full font-mono text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(255,94,0,0.4)] flex items-center gap-2 border border-neutral-800"
      >
        <Sparkles className="w-4 h-4 animate-pulse" />
        <span>Fazer Diagnóstico ⚡</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl h-[85vh] bg-[#111111] border border-neutral-800 rounded-sm shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Top Warning Strip */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF5E00] via-blue-600 to-[#FF5E00] opacity-80" />

              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-neutral-900 border-b border-neutral-800 mt-1">
                <div className="flex items-center space-x-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5E00] animate-pulse" />
                  <div>
                    <h3 className="font-anton text-lg tracking-wider text-white uppercase">ASSISTENTE DE DIAGNÓSTICO</h3>
                    <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">NEXO PERFORMANCE SYSTEM</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-neutral-400 hover:text-white transition-colors border border-transparent hover:border-neutral-800 rounded-sm"
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar */}
              {isStarted && (
                <div className="w-full h-1.5 bg-neutral-900 flex">
                  <div 
                    className="h-full bg-gradient-to-r from-[#0056D2] to-[#FF5E00] transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  />
                </div>
              )}

              {/* Dialogue / Chat Feed */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-neutral-950/60 custom-scrollbar">
                {chatHistory.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 border text-xs font-bold ${
                      msg.sender === 'bot' 
                        ? 'bg-[#111111] border-neutral-800 text-[#FF5E00]' 
                        : 'bg-[#0056D2] border-neutral-700 text-white'
                    }`}>
                      {msg.sender === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Message Bubble */}
                    <div className={`max-w-[80%] rounded-sm p-4 text-xs leading-relaxed font-sans ${
                      msg.sender === 'bot'
                        ? 'bg-[#111111] border border-neutral-800 text-neutral-200'
                        : 'bg-[#151515] border border-neutral-800 text-neutral-100 font-medium'
                    }`}>
                      {msg.text.split('\n').map((line, idx) => (
                        <p key={idx} className={idx > 0 ? 'mt-2' : ''}>
                          {line.startsWith('**') ? <strong>{line.replace(/\*\*/g, '')}</strong> : line}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Structured diagnostic result box inside feed at finish */}
                {isFinished && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="p-5 bg-neutral-900 border border-neutral-800 rounded-sm font-mono text-[11px] text-neutral-300 max-w-full space-y-4 shadow-inner"
                  >
                    <div className="flex items-center space-x-2 pb-2 border-b border-neutral-800 text-white font-bold text-xs uppercase tracking-wider">
                      <ShieldAlert className="w-4 h-4 text-[#FF5E00]" />
                      <span>Diagnóstico Inicial Consolidado</span>
                    </div>

                    <div className="space-y-1.5 max-h-60 overflow-y-auto pr-2 custom-scrollbar select-all">
                      <p><span className="text-neutral-500">EMPRESA:</span> {answers['empresa_nome']}</p>
                      <p><span className="text-neutral-500">RESPONSÁVEL:</span> {answers['empresa_responsavel']}</p>
                      <p><span className="text-neutral-500">WHATSAPP:</span> {answers['empresa_whatsapp']}</p>
                      <p><span className="text-neutral-500">E-MAIL:</span> {answers['empresa_email']}</p>
                      <p><span className="text-neutral-500">LOCALIZAÇÃO:</span> {answers['empresa_cidade']} - {answers['empresa_estado']}</p>
                      <p><span className="text-neutral-500">INSTAGRAM:</span> {answers['empresa_instagram']}</p>
                      {answers['empresa_site'] && <p><span className="text-neutral-500">SITE:</span> {answers['empresa_site']}</p>}
                      <p><span className="text-neutral-500">ATIVIDADE:</span> {answers['negocio_descricao']}</p>
                      <p><span className="text-neutral-500">OBJETIVO:</span> {answers['objetivo_principal'] === 'Outro' ? answers['objetivo_outro'] : answers['objetivo_principal']}</p>
                      <p><span className="text-neutral-500">ORÇAMENTO:</span> {answers['investimento_valor']}</p>
                    </div>

                    <div className="pt-3 border-t border-neutral-800 flex flex-col gap-3">
                      {!whatsappSent ? (
                        <button
                          onClick={handleSendWhatsApp}
                          disabled={isSendingWhatsApp}
                          className="w-full bg-[#FF5E00] hover:bg-[#ff7722] disabled:bg-neutral-800 text-black font-bold font-mono py-3 rounded-sm flex items-center justify-center gap-2 uppercase tracking-wider text-xs transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                          {isSendingWhatsApp ? 'Gerando link...' : 'Enviar para WhatsApp da NEXO'}
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="flex items-center gap-2 text-green-500 font-bold justify-center bg-green-500/10 border border-green-500/20 p-2 rounded-sm text-center">
                          <Check className="w-4 h-4 shrink-0" />
                          <span>Respostas enviadas com sucesso!</span>
                        </div>
                      )}
                      <p className="text-[9px] text-neutral-500 text-center uppercase tracking-widest leading-relaxed">
                        * Ao clicar, as respostas serão transferidas de forma legível para o WhatsApp +595 994 388 524.
                      </p>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="px-6 py-4 bg-neutral-900 border-t border-neutral-800 flex flex-col gap-3">
                {/* Stage Indicator */}
                {isStarted && !isFinished && (
                  <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 uppercase tracking-widest pb-1 border-b border-neutral-850">
                    <span>Etapa {currentQuestion.stageNum}/9: {currentQuestion.stage}</span>
                    <span className="text-[#FF5E00] font-bold">{getProgressPercentage()}% Concluído</span>
                  </div>
                )}

                {/* Question Option Pickers / Checkboxes */}
                {isStarted && !isFinished && currentQuestion && currentQuestion.type === 'select' && currentQuestion.options && (
                  <div className="flex flex-wrap gap-2 py-1">
                    {currentQuestion.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswerSubmit(opt)}
                        className="bg-neutral-800 hover:bg-neutral-700 hover:border-[#FF5E00] text-neutral-200 hover:text-white px-3 py-2 text-xs font-mono border border-neutral-700 rounded-sm transition-all duration-200"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input block switcher */}
                <div className="flex items-center gap-2">
                  {!isStarted ? (
                    <button
                      onClick={handleStart}
                      className="w-full bg-[#0056D2] hover:bg-blue-700 text-white font-mono text-xs font-black uppercase tracking-widest py-4 rounded-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <span>Sim, vamos começar!</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  ) : isFinished ? (
                    <div className="w-full text-center py-2 text-neutral-500 font-mono text-[10px] uppercase tracking-widest">
                      Diagnóstico finalizado. Obrigado!
                    </div>
                  ) : (
                    <>
                      {/* Text Input / Textarea Field */}
                      {currentQuestion.type === 'textarea' ? (
                        <textarea
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          onKeyDown={handleKeyDown}
                          placeholder={currentQuestion.placeholder}
                          className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-[#FF5E00] rounded-sm p-3 text-xs text-white placeholder-neutral-600 focus:outline-none font-sans min-h-[60px] resize-none"
                        />
                      ) : (
                        currentQuestion.type !== 'select' && (
                          <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={currentQuestion.placeholder}
                            className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-[#FF5E00] rounded-sm px-4 py-3.5 text-xs text-white placeholder-neutral-600 focus:outline-none font-sans"
                            autoFocus
                          />
                        )
                      )}

                      {/* Submit response button */}
                      {currentQuestion.type !== 'select' && (
                        <button
                          onClick={() => handleAnswerSubmit(inputText)}
                          disabled={!inputText.trim() && !currentQuestion.optional}
                          className="bg-[#0056D2] hover:bg-blue-700 disabled:bg-neutral-800 text-white p-3.5 rounded-sm border border-[#0056D2] disabled:border-neutral-800 transition-colors shrink-0"
                          aria-label="Enviar resposta"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
