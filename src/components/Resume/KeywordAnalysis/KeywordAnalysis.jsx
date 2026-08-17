import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, FileSearch, AlertCircle } from 'lucide-react';
import { keywordAnalysisData } from '../../../constants/resumeAnalysisData';

const KeywordAnalysis = () => {
  const { goodKeywords = [], needsImprovement = [] } = keywordAnalysisData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6 font-sans select-none"
    >
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <FileSearch className="h-5 w-5 text-primary" />
        <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
          Keyword & Action Verb Analysis
        </h3>
      </div>

      {/* Good Keywords Section */}
      <div>
        <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>Optimized Keywords ({goodKeywords.length})</span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {goodKeywords.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-xl border border-emerald-200/60 dark:border-emerald-900/40"
            >
              <span>{item.word}</span>
              <span className="text-[10px] bg-emerald-200/60 dark:bg-emerald-800/60 px-1.5 py-0.5 rounded-md">
                {item.count}x
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-slate-100 dark:bg-slate-800/60" />

      {/* Needs Improvement Section */}
      <div>
        <h4 className="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <AlertCircle className="h-4 w-4 text-amber-500" />
          <span>Verbs Needing Improvement ({needsImprovement.length})</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {needsImprovement.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 flex items-center justify-between gap-2"
            >
              <span className="text-xs font-extrabold line-through text-slate-400 dark:text-slate-500">
                "{item.word}"
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                {item.suggestion}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default KeywordAnalysis;
