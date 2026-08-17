import React from 'react';

const DashboardCard = ({ title, subtitle, headerActions, children, className = '' }) => {
  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300 font-sans ${className}`}>
      {(title || headerActions) && (
        <div className="flex items-center justify-between gap-4 mb-5 select-none">
          <div>
            {title && (
              <h3 className="font-heading font-extrabold text-base sm:text-lg text-slate-800 dark:text-white tracking-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
        </div>
      )}
      <div className="flex-1 w-full">{children}</div>
    </div>
  );
};

export default DashboardCard;
