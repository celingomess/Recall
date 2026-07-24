import React from 'react';

interface DailyGoalRingProps {
  current: number;
  goal?: number;
  size?: number;
  strokeWidth?: number;
}

export const DailyGoalRing: React.FC<DailyGoalRingProps> = ({
  current,
  goal = 50,
  size = 44,
  strokeWidth = 4,
}) => {
  const percentage = Math.min(Math.round((current / goal) * 100), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const isCompleted = percentage >= 100;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e8e8ed"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Ring (Apple Blue / Gold on completion) */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={isCompleted ? '#0071e3' : '#0071e3'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {/* Inner Label */}
      <span className="absolute text-[10px] font-bold text-[#1d1d1f]">
        {percentage}%
      </span>
    </div>
  );
};
