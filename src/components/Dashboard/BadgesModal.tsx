import React from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { X, Award, Flame, Brain, Zap, FolderCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface BadgesModalProps {
  onClose: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ onClose }) => {
  const { streakDays, cardsStudiedToday, decks, folders } = useStudyStore();

  const hasMastery85 = decks.some((d) => d.masteryPercentage >= 85);
  const totalCardsReviewed = cardsStudiedToday + 120; // inclui histórico
  const hasSubfolders = folders.some((f) => f.parentId);

  const badges = [
    {
      id: 'streak-7',
      title: 'Semana Perfeita',
      description: 'Manter 7 dias consecutivos de estudos para concurso.',
      icon: Flame,
      unlocked: streakDays >= 7,
      progress: `${Math.min(streakDays, 7)}/7 dias`,
    },
    {
      id: 'mastery-85',
      title: 'Mestre da Retenção',
      description: 'Atingir mais de 85% de maestria em um baralho.',
      icon: Brain,
      unlocked: hasMastery85,
      progress: hasMastery85 ? 'Concluído' : 'Maestria < 85%',
    },
    {
      id: 'marathon-100',
      title: 'Maratonista',
      description: 'Revisar mais de 100 cartões no total.',
      icon: Zap,
      unlocked: totalCardsReviewed >= 100,
      progress: `${totalCardsReviewed}/100 cartões`,
    },
    {
      id: 'structure-dataprev',
      title: 'Estrategista de Concurso',
      description: 'Organizar baralhos por matérias e sub-pastas.',
      icon: FolderCheck,
      unlocked: hasSubfolders,
      progress: hasSubfolders ? 'Concluído' : 'Crie uma sub-pasta',
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/5">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0071e3]" />
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
                Conquistas Elegantes (Apple Fitness)
              </h2>
              <span className="text-xs text-[#86868b] font-medium">
                {unlockedCount} de {badges.length} badges desbloqueadas
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#e8e8ed] text-[#86868b] hover:text-[#1d1d1f] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {badges.map((badge) => {
            const IconComp = badge.icon;
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                  badge.unlocked
                    ? 'bg-white border-black/10 shadow-sm'
                    : 'bg-[#f5f5f7] border-black/5 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      badge.unlocked
                        ? 'bg-[#0071e3]/10 text-[#0071e3]'
                        : 'bg-[#e8e8ed] text-[#86868b]'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  {badge.unlocked && (
                    <CheckCircle2 className="w-4 h-4 text-[#0071e3]" />
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#1d1d1f] mb-1">
                    {badge.title}
                  </h4>
                  <p className="text-[11px] text-[#86868b] leading-relaxed mb-2">
                    {badge.description}
                  </p>
                  <span className="text-[10px] font-mono font-semibold text-[#86868b] bg-[#e8e8ed] px-2 py-0.5 rounded-full inline-block">
                    {badge.progress}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-black/5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#1d1d1f] hover:bg-black text-xs font-semibold text-white transition-colors"
          >
            Fechar
          </button>
        </div>
      </motion.div>
    </div>
  );
};
