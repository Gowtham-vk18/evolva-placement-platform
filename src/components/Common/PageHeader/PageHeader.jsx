import React from 'react';
import { formatCurrentDate } from '../../../utils/formatters';

const PageHeader = ({ title, subtitle, showDate = true, children }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 font-sans select-none">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-none mb-1.5">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {showDate && (
          <div className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 px-3.5 py-2 rounded-xl border border-slate-200/40 dark:border-slate-700">
            {formatCurrentDate()}
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

export default PageHeader;
