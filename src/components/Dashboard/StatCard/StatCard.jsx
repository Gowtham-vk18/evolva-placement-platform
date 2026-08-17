import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const StatCard = ({ title, value, unit = '', icon: Icon, trend, trendType = 'up', colorClass = '' }) => {
  const getTrendIcon = () => {
    switch (trendType) {
      case 'up':
        return <ArrowUpRight className="h-3 w-3 text-emerald-500 stroke-[3]" />;
      case 'down':
        return <ArrowDownRight className="h-3 w-3 text-red-500 stroke-[3]" />;
      default:
        return <Minus className="h-3 w-3 text-slate-400 stroke-[3]" />;
    }
  };

  const getTrendBg = () => {
    switch (trendType) {
      case 'up':
        return 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450';
      case 'down':
        return 'bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-450';
      default:
        return 'bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between min-h-[135px] font-sans"
    >
      <div className="flex justify-between items-start select-none">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-450 tracking-wide">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-xl flex items-center justify-center ${colorClass}`}>
            <Icon className="h-4.5 w-4.5 stroke-[2]" />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1">
        <div className="flex items-baseline gap-0.5">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {value}
          </span>
          {unit && (
            <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
              {unit}
            </span>
          )}
        </div>

        {trend && (
          <div className="flex items-center gap-1.5 mt-1 select-none">
            <span className={`flex items-center justify-center p-0.5 rounded-full ${getTrendBg()}`}>
              {getTrendIcon()}
            </span>
            <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              {trend}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
