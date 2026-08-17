import React from 'react';

const Loading = ({ size = 'md', fullscreen = false, label = '' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3 font-sans select-none">
      <div 
        className={`rounded-full border-slate-200 border-t-primary animate-spin ${
          sizeClasses[size] || sizeClasses.md
        }`} 
      />
      {label && (
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 animate-pulse">
          {label}
        </span>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-sm flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return (
    <div className="w-full flex items-center justify-center py-8">
      {spinner}
    </div>
  );
};

export default Loading;
