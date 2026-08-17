import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import PageHeader from '../../components/Common/PageHeader/PageHeader';
import ScoreCard from '../../components/Resume/ScoreCard/ScoreCard';
import ATSGauge from '../../components/Resume/ATSGauge/ATSGauge';
import SkillsFound from '../../components/Resume/SkillsFound/SkillsFound';
import MissingSkills from '../../components/Resume/MissingSkills/MissingSkills';
import KeywordAnalysis from '../../components/Resume/KeywordAnalysis/KeywordAnalysis';
import GrammarFeedback from '../../components/Resume/GrammarFeedback/GrammarFeedback';
import ProjectsReview from '../../components/Resume/ProjectsReview/ProjectsReview';
import EducationReview from '../../components/Resume/EducationReview/EducationReview';
import StrengthWeakness from '../../components/Resume/StrengthWeakness/StrengthWeakness';
import Suggestions from '../../components/Resume/Suggestions/Suggestions';
import DownloadReport from '../../components/Resume/DownloadReport/DownloadReport';

const ResumeResults = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-6 font-sans select-none"
    >
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/resume-analyzer"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors py-1.5 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Upload Another Resume</span>
        </Link>

        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <Link to="/dashboard" className="hover:text-primary transition-colors">
            Dashboard
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
          <Link to="/resume-analyzer" className="hover:text-primary transition-colors">
            Resume Analyzer
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
          <span className="text-slate-800 dark:text-slate-200 font-bold">
            Analysis Report
          </span>
        </div>
      </div>

      {/* Page Header */}
      <PageHeader
        title="Resume Analysis Report"
        subtitle="Review your resume insights and discover how to improve your placement readiness."
        showDate={false}
      />

      {/* Top 4 Summary Score Cards */}
      <ScoreCard />

      {/* Main 2-Column Desktop Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols desktop) */}
        <div className="lg:col-span-7 flex flex-col gap-6 w-full">
          <ATSGauge />
          <SkillsFound />
          <MissingSkills />
          <KeywordAnalysis />
          <ProjectsReview />
          <EducationReview />
        </div>

        {/* Right Column (5 cols desktop) */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full">
          <GrammarFeedback />
          <Suggestions />
        </div>
      </div>

      {/* Strengths & Weaknesses Section */}
      <StrengthWeakness />

      {/* Download Report Footer Card */}
      <DownloadReport />
    </motion.div>
  );
};

export default ResumeResults;
