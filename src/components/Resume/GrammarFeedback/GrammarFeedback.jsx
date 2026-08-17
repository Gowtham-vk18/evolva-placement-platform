import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldAlert, FileText, Check } from 'lucide-react';
import { grammarFeedbackData } from '../../../constants/resumeAnalysisData';

const GrammarFeedback = () => {
  const { grammarScore, formatting, suggestions = [] } = grammarFeedbackData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-indigo-500" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Grammar & Formatting
          </h3>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-3 my-1">
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col">
          <span className="text-[10px] font-extrabold uppercase text-slate-400">Grammar Score</span>
          <span className="font-heading font-black text-xl text-emerald-600 dark:text-emerald-400">{grammarScore}</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col">
          <span className="text-[10px] font-extrabold uppercase text-slate-400">Formatting</span>
          <span className="font-heading font-black text-xl text-primary">{formatting}</span>
        </div>
      </div>

      {/* Suggestions List */}
      <div>
        <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-2">
          Recommended Enhancements:
        </h4>
        <div className="flex flex-col gap-2">
          {suggestions.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default GrammarFeedback;
