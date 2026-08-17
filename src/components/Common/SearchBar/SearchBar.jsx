import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ placeholder = 'Search courses, skills, interviews...', className = '', ...rest }) => {
  return (
    <div className={`relative flex items-center w-full max-w-sm ${className} font-sans`}>
      <div className="absolute left-3.5 text-slate-400 dark:text-slate-500 pointer-events-none group-focus-within:text-primary">
        <Search className="h-4 w-4 stroke-[2]" />
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full py-2.5 pl-10 pr-4 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200/60 dark:border-slate-700/60 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary dark:focus:border-primary transition-all duration-200"
        {...rest}
      />
    </div>
  );
};

export default SearchBar;
