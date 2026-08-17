import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Lock, CheckCircle2, Clock, Layers } from 'lucide-react';

const statusBadgeMap = {
  Completed: 'bg-emerald-50 text-emerald-600 border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/40',
  'In Progress': 'bg-amber-50 text-amber-600 border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/40',
  'Not Started': 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700/60'
};

const ModuleList = ({ modules = [] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-5 font-sans select-none"
    >
      <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-primary" />
          <h2 className="font-heading font-extrabold text-lg text-slate-800 dark:text-white tracking-tight">
            Course Curriculum & Modules
          </h2>
        </div>
        <span className="text-xs font-bold text-slate-400">
          {modules.length} Modules
        </span>
      </div>

      {/* List of 8 Modules */}
      <div className="flex flex-col gap-3">
        {modules.map((mod, index) => {
          const { number, title, duration, status, isLocked } = mod;
          const isCompleted = status === 'Completed';
          const isInProgress = status === 'In Progress';

          return (
            <motion.div
              key={mod.id || index}
              whileHover={{ scale: 1.005 }}
              className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                isInProgress
                  ? 'bg-primary/5 dark:bg-primary/10 border-primary/30 shadow-xs'
                  : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800/60 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
              }`}
            >
              {/* Left Side: Icon + Module Title */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                    isCompleted
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                      : isInProgress
                      ? 'bg-primary text-white shadow-md shadow-primary/20'
                      : 'bg-slate-200/60 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : isLocked ? (
                    <Lock className="h-4 w-4" />
                  ) : (
                    <PlayCircle className="h-5 w-5" />
                  )}
                </div>

                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">
                      Module {number}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 truncate">
                    {title}
                  </h4>
                </div>
              </div>

              {/* Right Side: Duration & Status Badge */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{duration}</span>
                </div>

                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                    statusBadgeMap[status] || statusBadgeMap['Not Started']
                  }`}
                >
                  {status}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ModuleList;
