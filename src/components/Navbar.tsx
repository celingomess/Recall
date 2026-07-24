import React from 'react';
import { useStudyStore } from '../stores/useStudyStore';
import { Flame, LayoutDashboard, Plus, Brain } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeView, setView, streakDays, cardsStudiedToday, resetSession } = useStudyStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/5 bg-white/80 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        
        {/* Brand - Recall */}
        <button
          onClick={resetSession}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-8 h-8 rounded-xl bg-[#0071e3] flex items-center justify-center text-white">
            <Brain className="w-4.5 h-4.5" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-[#1d1d1f]">
            Recall
          </span>
        </button>

        {/* Gamification Text Badges (Monocromático Apple Store) */}
        <div className="hidden md:flex items-center gap-6 text-xs text-[#86868b] font-medium">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#86868b]" />
            <span>{streakDays} dias de sequência</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3]" />
            <span>{cardsStudiedToday} revisados hoje</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setView('dashboard')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              activeView === 'dashboard'
                ? 'bg-[#e8e8ed] text-[#1d1d1f]'
                : 'text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#f5f5f7]'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Baralhos</span>
          </button>

          <button
            onClick={() => setView('generator')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium transition-all active:scale-95 shadow-none"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Gerar com IA</span>
          </button>
        </div>

      </div>
    </header>
  );
};
