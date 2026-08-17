import React from 'react';

// Reusable basic pulse block
export const SkeletonBlock = ({ className = '' }) => {
  return (
    <div className={`bg-slate-200 dark:bg-slate-800 animate-pulse rounded-lg ${className}`} />
  );
};

// Reusable Stats Card skeleton loader
export const StatCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[135px]">
      <div className="flex justify-between items-center">
        <SkeletonBlock className="w-24 h-4" />
        <SkeletonBlock className="w-9 h-9 rounded-xl" />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <SkeletonBlock className="w-16 h-8" />
        <SkeletonBlock className="w-32 h-3" />
      </div>
    </div>
  );
};

// Reusable Chart skeleton loader
export const ChartSkeleton = ({ height = '300px' }) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm w-full" style={{ height }}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <SkeletonBlock className="w-32 h-4 mb-2" />
          <SkeletonBlock className="w-48 h-3" />
        </div>
        <SkeletonBlock className="w-20 h-8" />
      </div>
      <div className="flex items-end justify-between h-48 gap-3 pt-4 px-2">
        <SkeletonBlock className="w-full h-[40%]" />
        <SkeletonBlock className="w-full h-[60%]" />
        <SkeletonBlock className="w-full h-[30%]" />
        <SkeletonBlock className="w-full h-[85%]" />
        <SkeletonBlock className="w-full h-[55%]" />
        <SkeletonBlock className="w-full h-[95%]" />
        <SkeletonBlock className="w-full h-[70%]" />
      </div>
    </div>
  );
};

// Reusable Table/List skeleton loader
export const ListSkeleton = ({ rows = 4 }) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm w-full flex flex-col gap-5">
      <SkeletonBlock className="w-40 h-5 mb-2" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-slate-50 dark:border-slate-800/30 pb-4 last:border-b-0 last:pb-0">
          <SkeletonBlock className="w-10 h-10 rounded-xl flex-shrink-0" />
          <div className="flex-1 flex flex-col gap-2">
            <SkeletonBlock className="w-1/3 h-4" />
            <SkeletonBlock className="w-2/3 h-3" />
          </div>
          <SkeletonBlock className="w-14 h-4 flex-shrink-0" />
        </div>
      ))}
    </div>
  );
};

const Skeleton = {
  Block: SkeletonBlock,
  StatCard: StatCardSkeleton,
  Chart: ChartSkeleton,
  List: ListSkeleton
};

export default Skeleton;
