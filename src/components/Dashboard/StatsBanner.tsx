import React, { useState } from 'react';
import { useStudyStore } from '../../stores/useStudyStore';
import { DailyGoalRing } from './DailyGoalRing';
import { BadgesModal } from './BadgesModal';
import { Flame, CheckCircle, Award, Target, CheckCircle2 } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export const StatsBanner: React.FC = () => {
  const { streakDays, cardsStudiedToday } = useStudyStore();
  const [showBadgesModal, setShowBadgesModal] = useState(false);
  
  const dailyGoal = 50;

  return (
    <div className="mb-10">
      <div className="bg-white rounded-3xl border border-black/5 p-6 shadow-none flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Streak & Today's Cards */}
        <div className="flex items-center gap-6 divide-x divide-black/5 w-full sm:w-auto">
          
          {/* Streak Days */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0071e3]/10 flex items-center justify-center text-[#0071e3]">
              <Flame className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight text-[#1d1d1f] block leading-none">
                {streakDays} dias
              </span>
              <span className="text-xs font-medium text-[#86868b] mt-1 block">
                Sequência de Estudos
              </span>
            </div>
          </div>

          {/* Cards Studied Today */}
          <div className="pl-6 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0071e3]/10 flex items-center justify-center text-[#0071e3]">
              <CheckCircle className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight text-[#1d1d1f] block leading-none">
                {cardsStudiedToday}
              </span>
              <span className="text-xs font-medium text-[#86868b] mt-1 block">
                Revisados Hoje
              </span>
            </div>
          </div>

        </div>

        {/* Right: Apple Fitness Style Daily Goal Ring & Badges Button */}
        <div className="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-black/5 pt-4 sm:pt-0">
          
          {/* Daily Ring */}
          <div className="flex items-center gap-3">
            <DailyGoalRing current={cardsStudiedToday} goal={dailyGoal} size={48} strokeWidth={4.5} />
            <div>
              <span className="text-xs font-semibold text-[#1d1d1f] block flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-[#0071e3]" />
                Meta Diária ({cardsStudiedToday}/{dailyGoal})
              </span>
              <span className="text-[11px] text-[#86868b] flex items-center gap-1">
                {cardsStudiedToday >= dailyGoal ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-[#0071e3]" />
                    <span>Anel Fechado Hoje!</span>
                  </>
                ) : (
                  'Faltam ' + Math.max(0, dailyGoal - cardsStudiedToday) + ' cartões'
                )}
              </span>
            </div>
          </div>

          {/* Badges Button */}
          <button
            onClick={() => setShowBadgesModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-xs font-semibold text-[#1d1d1f] transition-all border border-black/5 shrink-0"
          >
            <Award className="w-4 h-4 text-[#0071e3]" />
            <span>Badges</span>
          </button>

        </div>

      </div>

      {/* Badges Modal */}
      <AnimatePresence>
        {showBadgesModal && (
          <BadgesModal onClose={() => setShowBadgesModal(false)} />
        )}
      </AnimatePresence>

    </div>
  );
};
