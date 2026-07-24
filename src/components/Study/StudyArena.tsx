import React, { useEffect } from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { Flashcard3D } from './Flashcard3D';
import { SessionSummary } from './SessionSummary';
import { ArrowLeft, Keyboard, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const StudyArena: React.FC = () => {
  const {
    sessionCards,
    currentCardIndex,
    isFlipped,
    flipCard,
    rateCard,
    resetSession,
    decks,
    activeDeckId,
  } = useStudyStore();

  const activeDeck = decks.find((d) => d.id === activeDeckId);
  const isFinished = currentCardIndex >= sessionCards.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
      } else if (isFlipped) {
        if (e.key === '1') rateCard(1);
        if (e.key === '2') rateCard(2);
        if (e.key === '3') rateCard(3);
        if (e.key === '4') rateCard(4);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, flipCard, rateCard]);

  if (isFinished) {
    return <SessionSummary />;
  }

  const currentCard = sessionCards[currentCardIndex];
  const progressPercent = Math.round(((currentCardIndex + 1) / sessionCards.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 py-12 flex flex-col justify-between min-h-[calc(100vh-5rem)]">
      
      {/* Header Bar */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={resetSession}
            className="flex items-center gap-2 text-xs font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sair do Estudo</span>
          </button>

          <div className="text-center">
            <h3 className="text-base font-semibold tracking-tight text-[#1d1d1f] line-clamp-1">
              {activeDeck?.title || 'Recall Arena'}
            </h3>
            <span className="text-xs text-[#0071e3] font-medium">
              Cartão {currentCardIndex + 1} de {sessionCards.length}
            </span>
          </div>

          <button
            onClick={flipCard}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-black/5 text-xs font-medium text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors shadow-none"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Virar</span>
          </button>
        </div>

        {/* Solid Apple Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-[#e8e8ed] overflow-hidden mb-8">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-[#0071e3] rounded-full"
          />
        </div>
      </div>

      {/* 3D Flashcard Display Arena */}
      <div className="my-auto py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCard?.id || currentCardIndex}
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {currentCard && (
              <Flashcard3D
                card={currentCard}
                isFlipped={isFlipped}
                onFlip={flipCard}
                onRate={rateCard}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Keyboard Helper Legend Bar */}
      <div className="bg-white rounded-2xl border border-black/5 p-4 flex items-center justify-between max-w-xl mx-auto w-full text-xs text-[#86868b] font-medium mt-8 shadow-none">
        <div className="flex items-center gap-2">
          <Keyboard className="w-4 h-4 text-[#0071e3]" />
          <span className="font-semibold text-[#1d1d1f]">Atalhos:</span>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap justify-end">
          <span className="bg-[#f5f5f7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#1d1d1f]">
            <kbd className="font-bold">Espaço</kbd> Virar
          </span>
          <span className="bg-[#f5f5f7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#1d1d1f]">
            <kbd className="font-bold">1</kbd> Errei
          </span>
          <span className="bg-[#f5f5f7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#1d1d1f]">
            <kbd className="font-bold">2</kbd> Difícil
          </span>
          <span className="bg-[#f5f5f7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#1d1d1f]">
            <kbd className="font-bold">3</kbd> Bom
          </span>
          <span className="bg-[#f5f5f7] px-2.5 py-1 rounded-md text-xs font-semibold text-[#1d1d1f]">
            <kbd className="font-bold">4</kbd> Fácil
          </span>
        </div>
      </div>

    </div>
  );
};
