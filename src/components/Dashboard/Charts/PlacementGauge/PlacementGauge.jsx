import React from 'react';
import { motion } from 'framer-motion';

const PlacementGauge = ({ score = 82 }) => {
  // SVG Circle calculations
  const size = 160;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center font-sans select-none p-2 text-center">
      
      {/* Gauge Circle */}
      <div className="relative w-[160px] h-[160px] flex items-center justify-center mb-4">
        
        {/* Background Glowing Ring */}
        <div className="absolute w-[128px] h-[128px] rounded-full bg-accent/5 dark:bg-accent/10 blur-xl animate-pulse" />

        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background rail */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className="stroke-slate-100 dark:stroke-slate-800"
            fill="transparent"
          />
          {/* Animated score stroke */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="stroke-accent"
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Center Percentage Display */}
        <div className="absolute flex flex-col items-center justify-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            {score}%
          </motion.span>
          <span className="text-[9px] font-extrabold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
            Ready
          </span>
        </div>

      </div>

      {/* Label and descriptive text */}
      <div>
        <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">
          Excellent Progress
        </h4>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-semibold">
          Keep learning to unlock Tier-1 roles
        </p>
      </div>

    </div>
  );
};

export default PlacementGauge;
