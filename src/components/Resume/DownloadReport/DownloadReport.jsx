import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileCheck, CheckCircle2 } from 'lucide-react';

const DownloadReport = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35, ease: 'easeOut' }}
      className="bg-gradient-to-br from-primary to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-primary/15 flex flex-col sm:flex-row items-center justify-between gap-6 font-sans select-none"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20 flex-shrink-0">
          <FileCheck className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-heading font-extrabold text-base sm:text-lg tracking-tight">
            Download Complete Analysis Report
          </h3>
          <p className="text-xs text-white/80 font-medium mt-0.5">
            Export full ATS scoring breakdown, keyword feedback, and skill gap roadmap as a clean PDF summary.
          </p>
        </div>
      </div>

      <button
        onClick={handleDownload}
        className="w-full sm:w-auto py-3 px-6 rounded-2xl bg-white text-primary hover:bg-slate-100 text-xs font-extrabold flex items-center justify-center gap-2 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex-shrink-0"
      >
        {downloaded ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span className="text-emerald-600">Report Downloaded!</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4 text-primary" />
            <span>Download Report</span>
          </>
        )}
      </button>
    </motion.div>
  );
};

export default DownloadReport;
