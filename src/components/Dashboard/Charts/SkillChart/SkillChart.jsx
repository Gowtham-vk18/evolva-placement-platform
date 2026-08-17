import React from 'react';
import { motion } from 'framer-motion';

const colorGradients = [
  'from-blue-500 to-indigo-650 bg-primary',
  'from-indigo-500 to-purple-650 bg-secondary',
  'from-emerald-500 to-teal-650 bg-accent',
  'from-rose-500 to-pink-650 bg-rose-500',
  'from-amber-500 to-orange-550 bg-amber-500',
  'from-sky-500 to-blue-650 bg-sky-500'
];

const SkillChart = ({ data = [] }) => {
  return (
    <div className="flex flex-col gap-4 font-sans select-none">
      {data.map((item, index) => {
        const gradient = colorGradients[index % colorGradients.length];

        return (
          <div key={item.skill} className="flex flex-col gap-1.5">
            {/* Labels header */}
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800 dark:text-slate-200 tracking-tight">
                {item.skill}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-extrabold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-850 px-2 py-0.5 rounded-md">
                  {item.level}
                </span>
                <span className="text-slate-700 dark:text-slate-350">
                  {item.percentage}%
                </span>
              </div>
            </div>

            {/* Glowing progress rail */}
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 }}
                className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SkillChart;
