import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Deck } from '../../types';
import { useStudyStore } from '../../stores/useStudyStore';
import { isCardDueToday } from '../../utils/srsAlgorithm';
import { 
  Code, 
  Container, 
  Scale, 
  HeartPulse, 
  Brain, 
  Play, 
  Clock, 
  Layers,
  Edit2,
  Trash2,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

interface DeckCardProps {
  deck: Deck;
  index: number;
  onEdit: (deck: Deck) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Code,
  Container,
  Scale,
  HeartPulse,
  Brain,
  Layers,
};

export const DeckCard: React.FC<DeckCardProps> = ({ deck, index, onEdit }) => {
  const { selectDeck, deleteDeck } = useStudyStore();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const IconComponent = ICON_MAP[deck.iconName] || Brain;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirmDelete) {
      deleteDeck(deck.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const dueCardsCount = deck.cards.filter(isCardDueToday).length;

  // Níveis de Retenção Semânticos (Apple Style Status)
  const getSemanticStatus = (percentage: number) => {
    if (percentage < 50) {
      return {
        label: 'Atenção Necessária',
        colorClass: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
        icon: AlertTriangle,
      };
    } else if (percentage <= 80) {
      return {
        label: 'Em Evolução',
        colorClass: 'bg-blue-500/10 text-[#0071e3] border-blue-500/20',
        icon: TrendingUp,
      };
    } else {
      return {
        label: 'Domínio',
        colorClass: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
        icon: ShieldCheck,
      };
    }
  };

  const semanticStatus = getSemanticStatus(deck.masteryPercentage);
  const SemanticIcon = semanticStatus.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      whileHover={{ y: -2, transition: { duration: 0.15 } }}
      className="apple-card apple-card-interactive p-7 sm:p-8 flex flex-col justify-between cursor-pointer group relative"
      onClick={() => selectDeck(deck.id)}
    >
      <div>
        {/* Header Category, Pendency Badge & Actions */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium text-zinc-800 bg-[#e8e8ed]">
              {deck.category}
            </span>

            {/* Marcador Visual de Pendência */}
            {dueCardsCount > 0 ? (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                <AlertCircle className="w-3 h-3 text-rose-600" />
                <span>{dueCardsCount} revisar</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Em dia</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(deck);
              }}
              className="p-1.5 rounded-full hover:bg-[#e8e8ed] text-[#86868b] hover:text-[#0071e3] transition-colors"
              title="Editar Baralho"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleDelete}
              className={`p-1.5 rounded-full transition-colors ${
                confirmDelete
                  ? 'bg-rose-500 text-white font-bold text-[10px] px-2 py-0.5'
                  : 'hover:bg-rose-500/10 text-[#86868b] hover:text-rose-600'
              }`}
              title={confirmDelete ? 'Clique novamente para confirmar exclusão' : 'Excluir Baralho'}
            >
              {confirmDelete ? 'Confirmar?' : <Trash2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Icon & Title */}
        <div className="flex items-start gap-4 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-[#f5f5f7] flex items-center justify-center text-[#0071e3] shrink-0 group-hover:scale-105 transition-transform">
            <IconComponent className="w-5 h-5" />
          </div>

          <div>
            <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors line-clamp-1">
              {deck.title}
            </h3>
            <p className="text-sm font-normal text-[#86868b] line-clamp-2 mt-1.5 leading-relaxed">
              {deck.description}
            </p>
          </div>
        </div>
      </div>

      {/* Progress & Pill Button */}
      <div className="mt-8 pt-4 border-t border-black/5">
        
        {/* Apple Solid Progress Bar & Semantic Status */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
            {/* Status Semântico de Retenção */}
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${semanticStatus.colorClass}`}>
              <SemanticIcon className="w-3 h-3" />
              <span>{semanticStatus.label}</span>
            </span>

            <span className="text-[#1d1d1f] font-semibold">{deck.masteryPercentage}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#e8e8ed] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${deck.masteryPercentage}%` }}
              transition={{ duration: 0.5 }}
              className="h-full rounded-full bg-[#0071e3]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-[#86868b] font-medium">
            <Clock className="w-3.5 h-3.5 text-[#86868b]" />
            <span>{deck.cardCount} cartões</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              selectDeck(deck.id);
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-xs font-semibold text-white transition-colors shadow-none"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Estudar</span>
          </button>
        </div>

      </div>
    </motion.div>
  );
};
