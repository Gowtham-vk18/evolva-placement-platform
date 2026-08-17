import React from 'react';
import { Filter, RotateCcw, ChevronDown } from 'lucide-react';
import { difficultyOptions, durationOptions, ratingOptions } from '../../../constants/coursesData';

const CourseFilters = ({
  difficulty,
  setDifficulty,
  duration,
  setDuration,
  rating,
  setRating,
  onResetFilters,
  isFiltered
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3 font-sans">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-500 mr-1 select-none">
        <Filter className="h-3.5 w-3.5" />
        <span>Filters:</span>
      </div>

      {/* Difficulty Select Dropdown */}
      <div className="relative">
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="appearance-none py-2 pl-3.5 pr-8 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer transition-all shadow-xs"
        >
          {difficultyOptions.map((opt) => (
            <option key={opt} value={opt}>
              Difficulty: {opt}
            </option>
          ))}
        </select>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
      </div>

      {/* Duration Select Dropdown */}
      <div className="relative">
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="appearance-none py-2 pl-3.5 pr-8 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer transition-all shadow-xs"
        >
          {durationOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Duration: {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
      </div>

      {/* Rating Select Dropdown */}
      <div className="relative">
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="appearance-none py-2 pl-3.5 pr-8 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer transition-all shadow-xs"
        >
          {ratingOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Rating: {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
      </div>

      {/* Clear / Reset Filters Button */}
      {isFiltered && (
        <button
          onClick={onResetFilters}
          className="flex items-center gap-1.5 py-2 px-3 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/40 rounded-xl hover:bg-rose-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
};

export default CourseFilters;
