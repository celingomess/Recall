import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { Flashcard, SRSRating } from '../../types';
import { RotateCw, Sparkles, Check, X, BookOpen } from 'lucide-react';

interface Flashcard3DProps {
  card: Flashcard;
  isFlipped: boolean;
  onFlip: () => void;
  onRate: (rating: SRSRating) => void;
}

export const Flashcard3D: React.FC<Flashcard3DProps> = ({
  card,
  isFlipped,
  onFlip,
  onRate,
}) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-16, 16]);
  const opacityRight = useTransform(x, [20, 140], [0, 1]);
  const opacityLeft = useTransform(x, [-140, -20], [1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    const threshold = 90;
    if (info.offset.x > threshold) {
      onRate(3); // Swipe Right -> Bom
    } else if (info.offset.x < -threshold) {
      onRate(1); // Swipe Left -> Errei
    }
  };

  return (
    <div className="relative w-full max-w-xl mx-auto h-[420px] perspective-1000 select-none">
      
      {/* Swipe Badges Apple Store Style */}
      <motion.div
        style={{ opacity: opacityRight }}
        className="absolute top-6 right-6 z-30 px-4 py-1.5 rounded-full bg-[#0071e3]/10 border border-[#0071e3]/30 text-[#0071e3] font-semibold text-xs tracking-wider uppercase backdrop-blur-md flex items-center gap-1.5 pointer-events-none"
      >
        <Check className="w-4 h-4 stroke-[2.5]" />
        <span>Acertei</span>
      </motion.div>

      <motion.div
        style={{ opacity: opacityLeft }}
        className="absolute top-6 left-6 z-30 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-600 font-semibold text-xs tracking-wider uppercase backdrop-blur-md flex items-center gap-1.5 pointer-events-none"
      >
        <X className="w-4 h-4 stroke-[2.5]" />
        <span>Errei</span>
      </motion.div>

      {/* Card Body Container */}
      <motion.div
        style={{ x, rotate }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full transform-style-3d cursor-grab active:cursor-grabbing relative"
      >
        
        {/* ================= CARD FRONT ================= */}
        <div
          onClick={onFlip}
          className="absolute inset-0 w-full h-full backface-hidden bg-white border border-black/5 rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-none overflow-hidden group"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#e8e8ed] text-[#1d1d1f]">
              Frente
            </span>

            <div className="flex items-center gap-1.5 text-xs text-[#86868b] font-medium">
              <RotateCw className="w-3.5 h-3.5 text-[#0071e3] group-hover:rotate-180 transition-transform duration-500" />
              <span className="hidden sm:inline">Virar (Espaço)</span>
            </div>
          </div>

          {/* Front Concept */}
          <div className="my-auto text-center px-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] leading-snug">
              {card.front}
            </h2>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-[#86868b] pt-4 border-t border-black/5">
            <span className="flex items-center gap-1 text-[#86868b] font-medium text-xs">
              <BookOpen className="w-3.5 h-3.5" /> Dificuldade EF {card.easeFactor}
            </span>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFlip();
              }}
              className="px-4 py-1.5 rounded-full bg-[#e8e8ed] hover:bg-[#d2d2d7] text-xs font-semibold text-[#1d1d1f] transition-colors"
            >
              Revelar Verso
            </button>
          </div>
        </div>

        {/* ================= CARD BACK ================= */}
        <div
          onClick={onFlip}
          className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-white border border-[#0071e3]/30 rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-none overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#0071e3]/10 text-[#0071e3]">
              Verso
            </span>

            <span className="text-xs text-[#86868b] font-medium">
              Como foi a recuperação?
            </span>
          </div>

          {/* Back Answer */}
          <div className="my-auto text-left px-1 space-y-3">
            <p className="text-lg sm:text-xl font-medium text-[#1d1d1f] leading-relaxed">
              {card.back}
            </p>

            {card.explanation && (
              <div className="p-3.5 rounded-2xl bg-[#f5f5f7] text-xs text-[#86868b] flex items-start gap-2 border border-black/5 font-medium">
                <Sparkles className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5" />
                <span>{card.explanation}</span>
              </div>
            )}
          </div>

          {/* SRS Rating Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="grid grid-cols-4 gap-2 pt-4 border-t border-black/5"
          >
            {/* 1: Errei */}
            <button
              onClick={() => onRate(1)}
              className="py-2.5 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-600 text-xs font-semibold transition-all flex flex-col items-center gap-0.5 active:scale-95"
            >
              <span>[1] Errei</span>
              <span className="text-[10px] text-rose-500 font-normal">1 dia</span>
            </button>

            {/* 2: Difícil */}
            <button
              onClick={() => onRate(2)}
              className="py-2.5 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-600 text-xs font-semibold transition-all flex flex-col items-center gap-0.5 active:scale-95"
            >
              <span>[2] Difícil</span>
              <span className="text-[10px] text-amber-600 font-normal">2 dias</span>
            </button>

            {/* 3: Bom */}
            <button
              onClick={() => onRate(3)}
              className="py-2.5 rounded-2xl bg-[#0071e3]/10 hover:bg-[#0071e3]/20 border border-[#0071e3]/30 text-[#0071e3] text-xs font-semibold transition-all flex flex-col items-center gap-0.5 active:scale-95"
            >
              <span>[3] Bom</span>
              <span className="text-[10px] text-[#0071e3] font-normal">6 dias</span>
            </button>

            {/* 4: Fácil */}
            <button
              onClick={() => onRate(4)}
              className="py-2.5 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-600 text-xs font-semibold transition-all flex flex-col items-center gap-0.5 active:scale-95"
            >
              <span>[4] Fácil</span>
              <span className="text-[10px] text-emerald-600 font-normal">12 dias</span>
            </button>
          </div>

        </div>

      </motion.div>
    </div>
  );
};
