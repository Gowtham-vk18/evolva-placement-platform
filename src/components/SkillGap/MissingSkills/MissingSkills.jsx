import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const priorityConfig = {
  High: {
    badge: 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200/50 dark:border-red-900/30',
    dot: 'bg-red-500',
  },
  Medium: {
    badge: 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30',
    dot: 'bg-amber-500',
  },
  Low: {
    badge: 'bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border-slate-200/40 dark:border-slate-700/40',
    dot: 'bg-slate-400',
  },
};

const MissingSkills = ({ skills = [] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
      {skills.map((item, index) => {
        const config = priorityConfig[item.priority] || priorityConfig.Low;

        return (
          <motion.div
            key={item.skill}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.07, ease: 'easeOut' }}
            whileHover={{ y: -2 }}
            className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/60 rounded-2xl p-4 flex flex-col gap-3"
          >
            {/* Header: skill name + priority badge */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
                <span className="text-sm font-bold text-slate-800 dark:text-white">
                  {item.skill}
                </span>
              </div>
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border flex items-center gap-1 ${config.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                {item.priority}
              </span>
            </div>

            {/* Levels */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white dark:bg-slate-900 rounded-xl p-2">
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mb-0.5">
                  Current
                </p>
                <p className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                  {item.current}%
                </p>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-xl p-2">
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mb-0.5">
                  Required
                </p>
                <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  {item.required}%
                </p>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-xl p-2">
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mb-0.5">
                  Gap
                </p>
                <p className="text-sm font-extrabold text-red-500 dark:text-red-400">
                  {item.gap}%
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MissingSkills;
