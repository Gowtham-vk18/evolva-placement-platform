import React from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  Clock, 
  BarChart, 
  Globe, 
  CheckCircle2, 
  PlayCircle, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const CourseSidebar = ({ course }) => {
  const {
    duration,
    difficulty,
    progress = 20,
    language = 'English',
    certificateAvailable = true
  } = course;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm flex flex-col gap-6 font-sans select-none sticky top-24"
    >
      <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight border-b border-slate-100 dark:border-slate-800/60 pb-3">
        Course Summary & Meta
      </h3>

      {/* Progress Section */}
      <div>
        <div className="flex justify-between items-center text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-2">
          <span>YOUR PROGRESS</span>
          <span className="text-primary font-bold text-sm">{progress}%</span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Meta Features List */}
      <div className="flex flex-col gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
          <div className="flex items-center gap-2.5 text-slate-500">
            <Clock className="h-4 w-4 text-primary" />
            <span>Course Duration</span>
          </div>
          <span className="font-extrabold text-slate-800 dark:text-slate-200">{duration}</span>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
          <div className="flex items-center gap-2.5 text-slate-500">
            <BarChart className="h-4 w-4 text-indigo-500" />
            <span>Difficulty Level</span>
          </div>
          <span className="font-extrabold text-slate-800 dark:text-slate-200">{difficulty}</span>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
          <div className="flex items-center gap-2.5 text-slate-500">
            <Award className="h-4 w-4 text-amber-500" />
            <span>Certificate Available</span>
          </div>
          <span className="font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {certificateAvailable ? 'Yes' : 'No'}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-slate-500">
            <Globe className="h-4 w-4 text-sky-500" />
            <span>Language</span>
          </div>
          <span className="font-extrabold text-slate-800 dark:text-slate-200">{language}</span>
        </div>
      </div>

      {/* CTA Button */}
      <button className="w-full py-3 px-4 rounded-2xl bg-primary hover:bg-primary/90 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer">
        <PlayCircle className="h-4 w-4" />
        <span>Resume Course</span>
      </button>

      {/* Corporate Placement Guarantee Badge */}
      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
        <ShieldCheck className="h-5 w-5 text-emerald-500 flex-shrink-0" />
        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 leading-snug">
          Verified for Tier-1 corporate placement assessment tracks.
        </span>
      </div>
    </motion.div>
  );
};

export default CourseSidebar;
