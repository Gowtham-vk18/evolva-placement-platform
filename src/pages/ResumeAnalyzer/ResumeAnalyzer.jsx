import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../../components/Common/PageHeader/PageHeader';
import UploadCard from '../../components/Resume/UploadCard/UploadCard';
import UploadInstructions from '../../components/Resume/UploadInstructions/UploadInstructions';
import RecentResumes from '../../components/Resume/RecentResumes/RecentResumes';

const ResumeAnalyzer = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-6 font-sans select-none"
    >
      {/* Page Header */}
      <PageHeader
        title="Resume Analyzer"
        subtitle="Upload your resume and receive AI-powered feedback to improve your placement opportunities."
        showDate={false}
      />

      {/* Responsive Grid: Upload Card (Left/Main) & Sidebar Cards (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upload Card - Spans 7 columns on Desktop */}
        <div className="lg:col-span-7 w-full">
          <UploadCard />
        </div>

        {/* Instructions & History - Spans 5 columns on Desktop */}
        <div className="lg:col-span-5 w-full flex flex-col gap-6">
          <UploadInstructions />
          <RecentResumes />
        </div>
      </div>
    </motion.div>
  );
};

export default ResumeAnalyzer;
