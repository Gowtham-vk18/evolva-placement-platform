import React from 'react';
import { motion } from 'framer-motion';
import { Star, Code2, Lightbulb } from 'lucide-react';
import { projectsReviewData } from '../../../constants/resumeAnalysisData';

const ProjectsReview = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Projects Evaluation
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-400">
          3 Projects Evaluated
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {projectsReviewData.map((project) => (
          <div
            key={project.id}
            className="p-4 rounded-2xl bg-slate-50/60 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50 flex flex-col gap-2.5"
          >
            {/* Header: Project Name & Star Rating */}
            <div className="flex items-center justify-between">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white">
                {project.name}
              </h4>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-xs bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md">
                <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                <span>{project.rating} / 5</span>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-bold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200/60 dark:border-slate-700/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Improvement Suggestion */}
            <div className="flex items-start gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/40 mt-1">
              <Lightbulb className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>"{project.suggestion}"</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectsReview;
