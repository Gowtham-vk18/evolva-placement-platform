import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, BookOpen, Target, Sparkles, ShieldCheck } from 'lucide-react';

const CourseInfo = ({ course }) => {
  const {
    about,
    outcomes = [],
    prerequisites = [],
    skillsGained = []
  } = course;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6 font-sans select-none"
    >
      {/* About Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="font-heading font-extrabold text-lg text-slate-800 dark:text-white tracking-tight">
            About this course
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
          {about}
        </p>
      </div>

      <div className="h-px bg-slate-100 dark:bg-slate-800/60" />

      {/* Learning Outcomes Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Target className="h-5 w-5 text-emerald-500" />
          <h2 className="font-heading font-extrabold text-lg text-slate-800 dark:text-white tracking-tight">
            What you will learn
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {outcomes.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 bg-slate-50/70 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800/40">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-slate-100 dark:bg-slate-800/60" />

      {/* Skills Gained Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="h-5 w-5 text-indigo-500" />
          <h2 className="font-heading font-extrabold text-lg text-slate-800 dark:text-white tracking-tight">
            Skills you will gain
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {skillsGained.map((skill, idx) => (
            <span
              key={idx}
              className="text-xs font-bold bg-primary/10 text-primary dark:bg-primary/20 dark:text-indigo-300 px-3.5 py-1.5 rounded-xl border border-primary/20"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="h-px bg-slate-100 dark:bg-slate-800/60" />

      {/* Prerequisites Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="h-5 w-5 text-amber-500" />
          <h2 className="font-heading font-extrabold text-lg text-slate-800 dark:text-white tracking-tight">
            Prerequisites
          </h2>
        </div>
        <ul className="flex flex-col gap-2">
          {prerequisites.map((req, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 flex-shrink-0" />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default CourseInfo;
