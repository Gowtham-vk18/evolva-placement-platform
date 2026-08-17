import React from 'react';
import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({
  title = 'No Data Found',
  description = 'There are no items or activities available to display at this time.',
  icon: IconComponent = Inbox,
  actionLabel,
  onAction,
  actionLink,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center justify-center font-sans shadow-sm ${className}`}
    >
      <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-4 shadow-inner">
        <IconComponent className="h-8 w-8 stroke-[1.5]" />
      </div>

      <h3 className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100 tracking-tight mb-1 select-none">
        {title}
      </h3>

      <p className="text-xs sm:text-sm font-semibold text-slate-400 dark:text-slate-500 max-w-md leading-relaxed mb-6">
        {description}
      </p>

      {actionLabel && actionLink && (
        <Link
          to={actionLink}
          className="inline-flex items-center justify-center text-xs font-bold bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-2xl shadow-lg shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer select-none"
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && !actionLink && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center justify-center text-xs font-bold bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-2xl shadow-lg shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer select-none"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
