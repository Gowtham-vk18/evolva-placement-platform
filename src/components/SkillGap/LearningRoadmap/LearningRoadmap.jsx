import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    iconClass: 'text-emerald-500',
    labelClass: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/30',
    connectorClass: 'bg-emerald-400',
    label: 'Completed',
  },
  'in-progress': {
    icon: Loader2,
    iconClass: 'text-blue-500 animate-spin',
    labelClass: 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-900/30',
    connectorClass: 'bg-blue-300',
    label: 'In Progress',
  },
  'not-started': {
    icon: Circle,
    iconClass: 'text-slate-300 dark:text-slate-600',
    labelClass: 'bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 border-slate-200/40 dark:border-slate-700/40',
    connectorClass: 'bg-slate-200 dark:bg-slate-700',
    label: 'Not Started',
  },
};

const LearningRoadmap = ({ steps = [] }) => {
  return (
    <div className="flex flex-col font-sans select-none">
      {steps.map((step, index) => {
        const config = statusConfig[step.status] || statusConfig['not-started'];
        const Icon = config.icon;
        const isLast = index === steps.length - 1;

        return (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08, ease: 'easeOut' }}
            className="flex items-start gap-4"
          >
            {/* Icon + connector column */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 flex items-center justify-center shadow-sm">
                <Icon className={`h-4 w-4 ${config.iconClass}`} />
              </div>
              {!isLast && (
                <div className={`w-0.5 flex-1 min-h-[32px] ${config.connectorClass} mt-1 rounded-full`} />
              )}
            </div>

            {/* Content */}
            <div className={`flex-1 pb-${isLast ? '0' : '5'} pt-0.5`}>
              <div className="flex items-center gap-3 flex-wrap">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Step {step.step} · {step.label}
                  </p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">
                    {step.skill}
                  </p>
                </div>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ml-auto ${config.labelClass}`}
                >
                  {config.label}
                </span>
              </div>
              {!isLast && <div className="mb-4" />}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default LearningRoadmap;
