import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Wand2 } from 'lucide-react';

interface ShimmerSkeletonProps {
  stageText: string;
}

export const ShimmerSkeleton: React.FC<ShimmerSkeletonProps> = ({ stageText }) => {
  return (
    <div className="apple-card p-7 max-w-xl mx-auto my-6 relative overflow-hidden">
      
      {/* Background Animated Shimmer */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-black/5 to-transparent" />

      {/* Header Status */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#007AFF]/10 border border-[#007AFF]/20 flex items-center justify-center text-[#007AFF]">
            <Cpu className="w-5 h-5 animate-pulse text-[#007AFF]" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-zinc-900 flex items-center gap-2">
              Sintetizador Recall Ativo
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#007AFF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#007AFF]"></span>
              </span>
            </h4>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">{stageText}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F2F7] border border-black/5 text-[11px] text-zinc-600 font-mono font-medium">
          <Wand2 className="w-3.5 h-3.5 text-[#007AFF]" />
          <span>Sintetizando</span>
        </div>
      </div>

      {/* Skeleton cards */}
      <div className="space-y-3">
        {[1, 2, 3].map((item, idx) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.15 }}
            className="p-3.5 rounded-xl bg-[#F2F2F7] border border-black/5 relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 mb-2">
              <div className="w-1/2 h-3.5 bg-zinc-300 rounded animate-pulse" />
              <div className="w-12 h-3 bg-zinc-300 rounded-full animate-pulse" />
            </div>
            <div className="w-full h-3 bg-zinc-200 rounded animate-pulse mb-1.5" />
            <div className="w-3/4 h-3 bg-zinc-200 rounded animate-pulse" />
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-5">
        <div className="w-full h-1.5 rounded-full bg-[#E5E5EA] overflow-hidden">
          <div className="h-full bg-[#007AFF] w-3/4 animate-pulse rounded-full" />
        </div>
      </div>

    </div>
  );
};
