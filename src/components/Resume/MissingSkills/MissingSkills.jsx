import React from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertTriangle } from 'lucide-react';
import { missingSkillsData } from '../../../constants/resumeAnalysisData';

const MissingSkills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Missing Placement Skills ({missingSkillsData.length})
          </h3>
        </div>
        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 rounded-full border border-amber-200/50">
          Recommended Additions
        </span>
      </div>

      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        Adding these high-demand skills to your profile can boost recruiter interview callbacks by up to 40%.
      </p>

      <div className="flex flex-wrap gap-2 pt-1">
        {missingSkillsData.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.04 }}
            className="flex items-center gap-1.5 text-xs font-bold bg-amber-50/60 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 px-3 py-1.5 rounded-xl border border-amber-200/60 dark:border-amber-900/40 hover:bg-amber-100 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 stroke-[2.5]" />
            <span>{skill}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MissingSkills;
