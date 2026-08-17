import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Sparkles, AlertTriangle, TrendingUp, AlertCircle } from 'lucide-react';
import { summaryCardsData } from '../../../constants/resumeAnalysisData';

const iconMap = {
  Award,
  CheckCircle2,
  Sparkles,
  AlertTriangle
};

const ScoreCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans select-none">
      {summaryCardsData.map((item, index) => {
        const Icon = iconMap[item.iconName] || Award;
        const isWarning = item.trendType === 'warning';

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 tracking-tight">
                  {item.title}
                </span>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.colorClass}`}>
                  <Icon className="h-5 w-5 stroke-[2]" />
                </div>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-heading font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
                  {item.value}
                </span>
                {item.unit && (
                  <span className="text-xs font-bold text-slate-400">{item.unit}</span>
                )}
              </div>

              <div className="flex items-center gap-1 text-[11px] font-bold mb-2">
                {isWarning ? (
                  <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                ) : (
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                )}
                <span className={isWarning ? 'text-amber-500' : 'text-emerald-500'}>
                  {item.trend}
                </span>
              </div>
            </div>

            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 leading-snug border-t border-slate-100 dark:border-slate-800/60 pt-2.5">
              {item.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ScoreCard;
