import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';

const priorityBadge = {
  High: 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200/50 dark:border-red-900/30',
  Medium:
    'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30',
  Low: 'bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border-slate-200/40 dark:border-slate-700/40',
};

const rankColors = [
  'from-blue-500 to-indigo-600',
  'from-indigo-500 to-purple-600',
  'from-emerald-500 to-teal-600',
];

const PrioritySkills = ({ skills = [] }) => {
  return (
    <div className="flex flex-col gap-4 font-sans">
      {skills.map((item, index) => (
        <motion.div
          key={item.skill}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
          whileHover={{ y: -2 }}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start gap-4"
        >
          {/* Rank number */}
          <div
            className={`w-9 h-9 rounded-2xl bg-gradient-to-br ${rankColors[index % rankColors.length]} flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0 shadow-sm`}
          >
            {item.rank}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight">
                  {item.skill}
                </h4>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1 leading-relaxed max-w-sm">
                  {item.reason}
                </p>
              </div>
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border flex-shrink-0 ${priorityBadge[item.priority]}`}
              >
                {item.priority} Priority
              </span>
            </div>

            <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                <span>{item.estimatedTime}</span>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-white bg-primary hover:bg-primary/90 px-3.5 py-1.5 rounded-xl shadow-sm shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all select-none"
              >
                Start Learning
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PrioritySkills;
