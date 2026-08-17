import React from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../../components/Common/PageHeader/PageHeader';
import DashboardCard from '../../components/Dashboard/DashboardCard/DashboardCard';
import Skeleton from '../../components/Common/Skeleton/Skeleton';
import { Sparkles } from 'lucide-react';

const pathTitles = {
  profile: { title: 'Student Profile', desc: 'Manage your credentials, academic details, and preferences.' },
  courses: { title: 'Recommended Courses', desc: 'Browse customized pathways tailored to fill identified skill gaps.' },
  'resume-analyzer': { title: 'Resume ATS Scanner', desc: 'Optimize your resume using our conversational assessment scoring.' },
  'skill-gap': { title: 'Skill Gap Evaluator', desc: 'Test competencies in Python, SQL, DSA, System Design, and more.' },
  'mock-interview': { title: 'Conversational Mock Interviews', desc: 'Practice mock technical sessions with our interactive AI coach.' },
  'placement-prediction': { title: 'Placement Analytics', desc: 'Assess probability indexes matching tier-1 corporate credentials.' },
  recommendations: { title: 'AI Placement Recommendations', desc: 'Personalized recommendations targeting active hiring tracks.' },
  notifications: { title: 'System Notifications', desc: 'Review alert histories, scheduled assessments, and updates.' },
  settings: { title: 'Account Settings', desc: 'Configure system integrations, notification emails, and configurations.' }
};

const DashboardPlaceholder = () => {
  const location = useLocation();
  const path = location.pathname.split('/').pop();
  
  const pageDetails = pathTitles[path] || { 
    title: path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' '), 
    desc: 'This is a simulated placeholder page inheriting the Evolva dashboard foundation.' 
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      
      {/* Dynamic Header */}
      <PageHeader 
        title={pageDetails.title} 
        subtitle={pageDetails.desc} 
        showDate={true}
      />

      {/* Reusable Informative Banner Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-5">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
          <Sparkles className="h-6 w-6 text-primary animate-pulse" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-850 dark:text-slate-200 tracking-tight">
            Reusable Layout Inherited Successfully
          </h3>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 leading-normal">
            This module placeholder demonstrates successful viewport embedding and guard route enforcement. 
            Future features will plugin directly here, fetching live service hooks.
          </p>
        </div>
      </div>

      {/* Grid of Skeleton Placeholders to verify visual appearance */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 select-none mt-2">
        <Skeleton.StatCard />
        <Skeleton.StatCard />
        <Skeleton.StatCard />
      </div>

      {/* Composed Chart and List Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <Skeleton.Chart />
        </div>
        <div className="lg:col-span-5">
          <Skeleton.List rows={3} />
        </div>
      </div>

    </div>
  );
};

export default DashboardPlaceholder;
