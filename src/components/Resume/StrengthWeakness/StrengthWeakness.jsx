import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';
import { strengthsData, weaknessesData } from '../../../constants/resumeAnalysisData';

const StrengthWeakness = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans select-none"
    >
      {/* Strengths Card */}
      <div className="bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-900/40 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-emerald-100 dark:border-emerald-900/40 pb-3">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Key Profile Strengths
          </h3>
        </div>

        <div className="flex flex-col gap-2.5">
          {strengthsData.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 flex items-start gap-2.5 text-xs font-bold text-emerald-800 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weaknesses Card */}
      <div className="bg-white dark:bg-slate-900 border border-amber-100 dark:border-amber-900/40 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-amber-100 dark:border-amber-900/40 pb-3">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white tracking-tight">
            Identified Vulnerabilities
          </h3>
        </div>

        <div className="flex flex-col gap-2.5">
          {weaknessesData.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 flex items-start gap-2.5 text-xs font-bold text-amber-800 dark:text-amber-300"
            >
              <AlertCircle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default StrengthWeakness;
