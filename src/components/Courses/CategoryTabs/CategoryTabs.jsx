import React from 'react';
import { motion } from 'framer-motion';

const CategoryTabs = ({ categories = [], activeCategory = 'All', onSelectCategory }) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar py-1 select-none font-sans">
      <div className="flex items-center gap-2 min-w-max">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`relative py-2.5 px-4 rounded-2xl text-xs font-bold transition-colors cursor-pointer duration-200 ${
                isActive
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategoryTab"
                  className="absolute inset-0 bg-primary rounded-2xl shadow-md shadow-primary/20"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;
