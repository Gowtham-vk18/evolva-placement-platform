import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, CheckCircle2, FileCheck, Target, Sparkles, Layers } from 'lucide-react';

const tips = [
  {
    title: 'ATS-Friendly Formatting',
    desc: 'Use standard fonts and clear headings (Experience, Projects, Education) without tables or images.'
  },
  {
    title: 'Include Highlighted Projects',
    desc: 'Detail 2-3 key technical projects with GitHub links and measurable impact.'
  },
  {
    title: 'Match Technical Skills',
    desc: 'List core competencies (e.g. Python, SQL, React, DSA) matching target corporate job roles.'
  },
  {
    title: 'Use Strong Action Verbs',
    desc: 'Begin bullet points with verbs like Engineered, Developed, Optimized, and Implemented.'
  },
  {
    title: 'Keep to a Single Page',
    desc: 'Maintain a concise, high-density 1-page layout for optimal recruiter scanning.'
  }
];

const UploadInstructions = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-5 font-sans select-none"
    >
      <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800/60 pb-4">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0">
          <Lightbulb className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            ATS Optimization Guidelines
          </h3>
          <p className="text-[11px] font-semibold text-slate-400">
            Follow these tips to boost your automated resume parsing score.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {tips.map((tip, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/60 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/40"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {tip.title}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-normal mt-0.5">
                {tip.desc}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default UploadInstructions;
