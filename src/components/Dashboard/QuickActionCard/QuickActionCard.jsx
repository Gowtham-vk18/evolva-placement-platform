import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const QuickActionCard = ({ title, description, actionLabel, path, color }) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between min-h-[175px] font-sans"
    >
      <div>
        <h4 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
          {title}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-5">
        <Link
          to={path}
          className={`inline-flex items-center gap-1.5 text-xs font-bold bg-slate-50 hover:bg-slate-100/80 dark:bg-slate-800 dark:hover:bg-slate-700/80 ${color} py-2.5 px-4 rounded-xl transition-all w-max`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
};

export default QuickActionCard;
