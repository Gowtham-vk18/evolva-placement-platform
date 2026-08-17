import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { aiSuggestionsData } from '../../../constants/resumeAnalysisData';

const Suggestions = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            AI Placement Recommendations
          </h3>
        </div>
        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-0.5 rounded-full border border-indigo-200/50">
          5 Actions
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {aiSuggestionsData.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-slate-50/60 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50 flex flex-col justify-between gap-2 hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors"
          >
            <div className="flex items-start gap-2.5">
              <Lightbulb className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                  {item.title}
                </h4>
                <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 leading-normal mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Suggestions;
