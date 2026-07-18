import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, DollarSign, Target, MousePointerClick, RefreshCw, Layers, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DashboardMockup() {
  const [budget, setBudget] = useState<number>(3000);
  const [activeTab, setActiveTab] = useState<'optimized' | 'generic'>('optimized');

  // Math simulation for Nexo (Optimized) vs Generic setup
  const nexoCtr = 2.8; // 2.8% CTR
  const genericCtr = 1.1; // 1.1% CTR
  const nexoCpc = 1.20; // R$ 1.20 CPC
  const genericCpc = 2.90; // R$ 2.90 CPC
  const conversionRate = 3.5; // 3.5% conversion rate

  const simulateStats = (b: number, tab: 'optimized' | 'generic') => {
    const ctr = tab === 'optimized' ? nexoCtr : genericCtr;
    const cpc = tab === 'optimized' ? nexoCpc : genericCpc;
    const clicks = Math.round(b / cpc);
    const impressions = Math.round((clicks / (ctr / 100)));
    const leads = Math.round(clicks * (conversionRate / 100));
    const costPerLead = leads > 0 ? (b / leads).toFixed(2) : '0.00';

    return {
      impressions: impressions.toLocaleString('pt-BR'),
      clicks: clicks.toLocaleString('pt-BR'),
      leads: leads.toLocaleString('pt-BR'),
      cpl: costPerLead,
      ctr: ctr.toFixed(1) + '%',
      cpc: 'R$ ' + cpc.toFixed(2),
    };
  };

  const optimizedStats = simulateStats(budget, 'optimized');
  const genericStats = simulateStats(budget, 'generic');
  const currentStats = activeTab === 'optimized' ? optimizedStats : genericStats;

  return (
    <div id="dashboard-mockup" className="relative w-full max-w-5xl mx-auto rounded-2xl border border-white/10 bg-brand-black p-4 md:p-6 shadow-2xl overflow-hidden">
      {/* Glow effects */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

      {/* Window Controls */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="text-xs font-mono text-white/40 ml-2">nexo-ads-performance-v3.io</span>
        </div>
        <div className="flex bg-white/5 rounded-lg p-1 border border-white/5">
          <button
            onClick={() => setActiveTab('optimized')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
              activeTab === 'optimized'
                ? 'bg-brand-blue text-white shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            NEXO (Estratégico)
          </button>
          <button
            onClick={() => setActiveTab('generic')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
              activeTab === 'generic'
                ? 'bg-red-950/50 text-red-400 border border-red-500/20'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Tráfego Amador
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono text-white/60 uppercase tracking-wider">Simular Verba Mensal</label>
              <span className="text-sm font-mono font-bold text-brand-orange">
                R$ {budget.toLocaleString('pt-BR')}
              </span>
            </div>
            
            <input
              type="range"
              min="1000"
              max="30000"
              step="500"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-orange focus:outline-none"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40">
              <span>R$ 1.000</span>
              <span>R$ 15.000</span>
              <span>R$ 30.000+</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
            <h4 className="text-xs font-mono text-white/60 uppercase tracking-wider">Comparativo Técnico</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs p-2 rounded bg-black/30">
                <span className="text-white/60">Taxa de Cliques (CTR)</span>
                <span className={`font-mono font-bold ${activeTab === 'optimized' ? 'text-green-400' : 'text-red-400'}`}>
                  {currentStats.ctr}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded bg-black/30">
                <span className="text-white/60">Custo por Clique (CPC)</span>
                <span className={`font-mono font-bold ${activeTab === 'optimized' ? 'text-green-400' : 'text-red-400'}`}>
                  {currentStats.cpc}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs p-2 rounded bg-black/30">
                <span className="text-white/60">Custo por Lead Médio</span>
                <span className={`font-mono font-bold ${activeTab === 'optimized' ? 'text-green-400' : 'text-red-400'}`}>
                  R$ {currentStats.cpl}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/20">
            <div className="flex items-start space-x-3">
              {activeTab === 'optimized' ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white">Estratégia Nexo Ativa</h5>
                    <p className="text-[11px] text-white/60 mt-1">
                      Públicos segmentados, exclusões de tráfego frio, testes AB de anúncios e pixel otimizado para conversão máxima.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-red-400">Tráfego Desorganizado</h5>
                    <p className="text-[11px] text-white/40 mt-1">
                      Anúncios criados sem pixel calibrado, públicos sobrepostos, verba desperdiçada e falta de testes sistemáticos.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Dashboard Visualization Area */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Main big metric card: Leads */}
          <div className="md:col-span-2 p-5 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-wider">Leads Estimados</span>
                <h3 className="text-4xl font-anton mt-1 tracking-wider text-white">
                  {currentStats.leads}
                </h3>
              </div>
              <div className={`p-2 rounded-lg ${activeTab === 'optimized' ? 'bg-brand-blue/10 text-brand-blue' : 'bg-red-500/10 text-red-400'}`}>
                <Target className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-white/60">
              <span>Taxa de conversão estimada: 3.5%</span>
              <span className={`flex items-center space-x-1 ${activeTab === 'optimized' ? 'text-green-400' : 'text-red-400'}`}>
                <TrendingUp className="w-3 h-3 mr-1" />
                {activeTab === 'optimized' ? '+154% de eficiência' : '-62% desperdiçados'}
              </span>
            </div>
          </div>

          {/* Metric card 2: Clicks */}
          <div className="p-5 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-between min-h-[120px]">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-wider">Cliques Gerados</span>
                <h4 className="text-2xl font-bold font-manrope mt-1 text-white">
                  {currentStats.clicks}
                </h4>
              </div>
              <div className="p-2 rounded-lg bg-white/5 text-white/60">
                <MousePointerClick className="w-4 h-4" />
              </div>
            </div>
            <div className="text-[11px] text-white/40 mt-2">
              Verba líquida convertida em visitas qualificadas.
            </div>
          </div>

          {/* Metric card 3: Impressions */}
          <div className="p-5 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-between min-h-[120px]">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-wider">Impressões de Marca</span>
                <h4 className="text-2xl font-bold font-manrope mt-1 text-white">
                  {currentStats.impressions}
                </h4>
              </div>
              <div className="p-2 rounded-lg bg-white/5 text-white/60">
                <Layers className="w-4 h-4" />
              </div>
            </div>
            <div className="text-[11px] text-white/40 mt-2">
              Alcance visual do negócio nas redes de anúncio.
            </div>
          </div>

          {/* Graphical illustration representing funnel */}
          <div className="md:col-span-2 p-5 rounded-xl bg-black/40 border border-white/5">
            <h4 className="text-xs font-mono text-white/60 uppercase tracking-wider mb-4 flex items-center">
              <span className="w-2 h-2 rounded-full bg-brand-orange mr-2 animate-pulse" />
              Visualizador de Funil de Tráfego
            </h4>
            
            <div className="space-y-3">
              {/* Impressions Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-white/60 mb-1">
                  <span>Alcance Geral</span>
                  <span>{currentStats.impressions} visualizações</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-white/25" style={{ width: '100%' }} />
                </div>
              </div>

              {/* Clicks Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-white/60 mb-1">
                  <span>Cliques no Site (Interesse)</span>
                  <span>{currentStats.clicks} acessos</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: activeTab === 'optimized' ? '40%' : '15%' }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${activeTab === 'optimized' ? 'bg-brand-blue' : 'bg-red-400'}`} 
                  />
                </div>
              </div>

              {/* Leads Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-white/60 mb-1">
                  <span>Contatos / Leads Comerciais</span>
                  <span>{currentStats.leads} leads</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: activeTab === 'optimized' ? '18%' : '4%' }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${activeTab === 'optimized' ? 'bg-brand-orange' : 'bg-red-600'}`} 
                  />
                </div>
              </div>
            </div>

            {/* Performance note */}
            <div className="mt-4 pt-3 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[11px] text-white/50">
              <span>*Cálculo baseado em estatísticas médias de mercado de contas administradas pela NEXO.</span>
              {activeTab === 'optimized' && (
                <span className="text-brand-orange font-bold mt-1 sm:mt-0">ROI Médio Estimado superior a 350%</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
