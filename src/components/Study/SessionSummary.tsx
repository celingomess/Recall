import React from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { CheckCircle2, RotateCcw, LayoutDashboard, Clock, Target, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export const SessionSummary: React.FC = () => {
  const { sessionStats, activeDeckId, selectDeck, setView, resetSession } = useStudyStore();

  if (!sessionStats) return null;

  const durationSeconds = Math.round((Date.now() - sessionStats.startTime) / 1000);
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = durationSeconds % 60;
  const timeFormatted = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

  const accuracy = sessionStats.cardsReviewed > 0
    ? Math.round((sessionStats.correctCount / sessionStats.cardsReviewed) * 100)
    : 0;

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl border border-black/5 p-8 text-center shadow-none space-y-8"
      >
        {/* Apple HIG Victory Badge */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#0071e3]/10 animate-ping" />
          <div className="relative w-20 h-20 rounded-full bg-[#0071e3] text-white flex items-center justify-center shadow-none">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>
        </div>

        {/* Title */}
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-[#1d1d1f]">
            Sessão Concluída
          </h2>
          <p className="text-sm font-medium text-[#86868b] mt-1">
            Seus dados de retenção e repetição espaçada foram atualizados com sucesso.
          </p>
        </div>

        {/* Apple Inset Grouped Table */}
        <div className="bg-[#f5f5f7] rounded-2xl border border-black/5 divide-y divide-black/5 text-xs text-[#1d1d1f]">
          
          <div className="flex items-center justify-between p-4 font-medium">
            <span className="text-[#86868b] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0071e3]" />
              Cartões Revisados
            </span>
            <span className="font-semibold">{sessionStats.cardsReviewed} de {sessionStats.totalCards}</span>
          </div>

          <div className="flex items-center justify-between p-4 font-medium">
            <span className="text-[#86868b] flex items-center gap-2">
              <Target className="w-4 h-4 text-[#0071e3]" />
              Taxa de Acerto (Precisão)
            </span>
            <span className="font-semibold text-emerald-600">{accuracy}%</span>
          </div>

          <div className="flex items-center justify-between p-4 font-medium">
            <span className="text-[#86868b] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#0071e3]" />
              Tempo de Estudo
            </span>
            <span className="font-semibold">{timeFormatted}</span>
          </div>

          <div className="p-4 grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="bg-white p-2.5 rounded-xl border border-black/5">
              <span className="block text-emerald-600 font-bold text-sm">{sessionStats.correctCount}</span>
              <span className="text-[#86868b]">Acertos</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-black/5">
              <span className="block text-amber-600 font-bold text-sm">{sessionStats.hardCount}</span>
              <span className="text-[#86868b]">Difíceis</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-black/5">
              <span className="block text-rose-600 font-bold text-sm">{sessionStats.failedCount}</span>
              <span className="text-[#86868b]">Erros</span>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          {activeDeckId && (
            <button
              onClick={() => selectDeck(activeDeckId)}
              className="w-full sm:flex-1 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-none"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Estudar Novamente</span>
            </button>
          )}

          <button
            onClick={() => {
              resetSession();
              setView('dashboard');
            }}
            className="w-full sm:flex-1 py-3 rounded-full bg-[#e8e8ed] hover:bg-[#d2d2d7] text-[#1d1d1f] text-xs font-semibold flex items-center justify-center gap-2 transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Ir ao Dashboard</span>
          </button>
        </div>

      </motion.div>
    </div>
  );
};
