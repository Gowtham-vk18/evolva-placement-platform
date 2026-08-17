import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, CheckCircle2 } from 'lucide-react';
import { educationReviewData } from '../../../constants/resumeAnalysisData';

const EducationReview = () => {
  const { score, suggestions = [] } = educationReviewData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-indigo-500" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Education Section Audit
          </h3>
        </div>
        <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-200/50">
          Score: {score}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
          Suggestions to Maximise Impact:
        </h4>
        {suggestions.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default EducationReview;
