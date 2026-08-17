import React from 'react';
import { motion } from 'framer-motion';

const SkillComparison = ({ skills = [] }) => {
  return (
    <div className="flex flex-col gap-5 font-sans">
      {skills.map((item, index) => {
        const gap = item.required - item.current;
        const isMet = item.current >= item.required;

        return (
          <motion.div
            key={item.skill}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
            className="flex flex-col gap-2"
          >
            {/* Skill label row */}
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800 dark:text-slate-200 tracking-tight">
                {item.skill}
              </span>
              <div className="flex items-center gap-3">
                {!isMet && (
                  <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-2 py-0.5 rounded-full border border-amber-200/50 dark:border-amber-900/30">
                    Gap: {gap}%
                  </span>
                )}
                {isMet && (
                  <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-full border border-emerald-200/50 dark:border-emerald-900/30">
                    ✓ Met
                  </span>
                )}
              </div>
            </div>

            {/* Current level bar */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  Current
                </span>
                <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400">
                  {item.current}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.current}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut', delay: index * 0.07 }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
                />
              </div>
            </div>

            {/* Required level bar */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  Required
                </span>
                <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400">
                  {item.required}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.required}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut', delay: index * 0.07 + 0.15 }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 opacity-60"
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SkillComparison;
