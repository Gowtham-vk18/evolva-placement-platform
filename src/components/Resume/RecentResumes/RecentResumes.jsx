import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, FileCheck, ArrowUpRight } from 'lucide-react';

const mockRecentResumes = [
  {
    id: 1,
    filename: 'Resume_v3.pdf',
    date: 'July 2026',
    size: '1.2 MB',
    status: 'Analyzed',
    score: 88
  },
  {
    id: 2,
    filename: 'Gowtham_Resume_2026.pdf',
    date: 'June 2026',
    size: '980 KB',
    status: 'Analyzed',
    score: 82
  },
  {
    id: 3,
    filename: 'Resume_Draft.docx',
    date: 'May 2026',
    size: '640 KB',
    status: 'Draft',
    score: 74
  }
];

const statusStyleMap = {
  Analyzed: 'bg-emerald-50 text-emerald-600 border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/40',
  Draft: 'bg-amber-50 text-amber-600 border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/40'
};

const RecentResumes = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 font-sans select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Recent Resume Uploads
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-400">
          History
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {mockRecentResumes.map((item) => (
          <div
            key={item.id}
            className="p-3.5 rounded-2xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50 flex items-center justify-between gap-3 hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 truncate">
                  {item.filename}
                </h4>
                <span className="text-[11px] font-semibold text-slate-400">
                  {item.date} • {item.size}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${statusStyleMap[item.status]}`}>
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentResumes;
