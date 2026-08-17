import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { atsScoreData } from '../../../constants/resumeAnalysisData';

const ATSGauge = () => {
  const { score = 91, status = 'Excellent', explanation } = atsScoreData;
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col items-center justify-center text-center font-sans select-none"
    >
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="h-5 w-5 text-emerald-500" />
        <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
          ATS Compatibility Gauge
        </h3>
      </div>

      {/* SVG Circular Progress Gauge */}
      <div className="relative w-44 h-44 flex items-center justify-center my-2">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background Track */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            className="stroke-slate-100 dark:stroke-slate-800"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Animated Green Gauge Bar */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            className="stroke-emerald-500"
            strokeWidth="12"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Inner Counter Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-heading font-black text-3xl sm:text-4xl text-slate-800 dark:text-white tracking-tight"
          >
            {score}%
          </motion.span>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full mt-1 border border-emerald-200/60 dark:border-emerald-800/40">
            {status}
          </span>
        </div>
      </div>

      {/* Explanation Banner */}
      <div className="mt-4 p-3.5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 max-w-md">
        <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
        <span>{explanation}</span>
      </div>
    </motion.div>
  );
};

export default ATSGauge;
