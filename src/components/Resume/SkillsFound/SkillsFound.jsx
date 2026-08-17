import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { skillsFoundData } from '../../../constants/resumeAnalysisData';

const SkillsFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-500" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Skills Identified ({skillsFoundData.length})
          </h3>
        </div>
        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-200/50">
          Verified
        </span>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {skillsFoundData.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            className="flex items-center gap-1.5 text-xs font-bold bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-700/50 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 dark:hover:bg-indigo-950/30 dark:hover:text-indigo-300 transition-colors"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            <span>{skill}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillsFound;
