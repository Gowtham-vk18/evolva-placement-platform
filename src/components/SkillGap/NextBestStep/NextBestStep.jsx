import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const NextBestStep = ({ message = '', cta = 'Start Learning' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-indigo-700 rounded-3xl p-6 sm:p-8 shadow-xl shadow-primary/20 font-sans"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-12 translate-x-12 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 translate-y-8 -translate-x-8 pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        {/* Icon */}
        <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/20 shadow-inner">
          <Sparkles className="h-6 w-6 text-white" />
        </div>

        {/* Text */}
        <div className="flex-1">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/60 mb-1 select-none">
            AI Recommendation · Your Next Best Step
          </p>
          <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
            "{message}"
          </p>
        </div>

        {/* CTA Button */}
        <Link
          to="/courses"
          className="flex items-center gap-2 text-xs font-extrabold bg-white text-primary hover:bg-white/90 py-3 px-5 rounded-2xl shadow-lg shadow-black/10 hover:scale-[1.03] active:scale-[0.97] transition-all flex-shrink-0 select-none"
        >
          <span>{cta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
};

export default NextBestStep;
