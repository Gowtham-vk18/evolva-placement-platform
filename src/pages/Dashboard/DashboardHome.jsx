import React from 'react';
import PageHeader from '../../components/Common/PageHeader/PageHeader';
import StatCard from '../../components/Dashboard/StatCard/StatCard';
import DashboardCard from '../../components/Dashboard/DashboardCard/DashboardCard';
import QuickActionCard from '../../components/Dashboard/QuickActionCard/QuickActionCard';
import ProgressChart from '../../components/Dashboard/Charts/ProgressChart/ProgressChart';
import SkillChart from '../../components/Dashboard/Charts/SkillChart/SkillChart';
import PlacementGauge from '../../components/Dashboard/Charts/PlacementGauge/PlacementGauge';
import RecentActivity from '../../components/Dashboard/RecentActivity/RecentActivity';
import { useAuth } from '../../hooks/useAuth';
import { 
  statCardsData, 
  learningProgressData, 
  skillOverviewData, 
  recentActivityData, 
  quickActionsData 
} from '../../constants/dashboardData';
import { Sparkles, FileText, BookOpen, Video, BrainCircuit, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardHome = () => {
  const { user } = useAuth();
  const displayName = user?.fullName || user?.name || 'Gowtham';

  return (
    <div className="flex flex-col gap-6 font-sans">
      
      {/* Welcome Banner / Page Header */}
      <PageHeader
        title={`Welcome back, ${displayName}`}
        subtitle="Let's continue translating your skill improvements into corporate placement credentials."
        showDate={true}
      />

      {/* Quick Action Button Links */}
      <div className="flex flex-wrap gap-3 mb-2 select-none">
        <Link 
          to="/resume-analyzer" 
          className="flex items-center gap-2 text-xs font-bold bg-primary text-white py-3 px-5 rounded-2xl shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <FileText className="h-4 w-4" />
          <span>Resume Analysis</span>
        </Link>
        <Link 
          to="/courses" 
          className="flex items-center gap-2 text-xs font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 py-3 px-5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <BookOpen className="h-4 w-4 text-indigo-500" />
          <span>Continue Learning</span>
        </Link>
        <Link 
          to="/mock-interview" 
          className="flex items-center gap-2 text-xs font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 py-3 px-5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <Video className="h-4 w-4 text-rose-500" />
          <span>Start Mock Interview</span>
        </Link>
        <Link 
          to="/placement-prediction" 
          className="flex items-center gap-2 text-xs font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 py-3 px-5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <BrainCircuit className="h-4 w-4 text-emerald-500" />
          <span>View Placement Score</span>
        </Link>
      </div>

      {/* Grid of 6 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCardsData.map((stat, i) => (
          <StatCard
            key={i}
            title={stat.title}
            value={stat.value}
            unit={stat.unit}
            icon={stat.icon}
            trend={stat.trend}
            trendType={stat.trendType}
            colorClass={stat.colorClass}
          />
        ))}
      </div>

      {/* Core Interactive Section: Learning Charts & Skills Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
        {/* Learning hours chart - spans 7 columns */}
        <div className="lg:col-span-7 flex">
          <DashboardCard 
            title="Weekly Learning Progress" 
            subtitle="Composed view of hours studied vs tasks completed"
            className="w-full"
          >
            <ProgressChart data={learningProgressData} />
          </DashboardCard>
        </div>

        {/* Skill overview list - spans 5 columns */}
        <div className="lg:col-span-5 flex">
          <DashboardCard 
            title="Skill Proficiency Overview" 
            subtitle="Assessed competencies across core placement nodes"
            className="w-full"
          >
            <SkillChart data={skillOverviewData} />
          </DashboardCard>
        </div>
      </div>

      {/* Placement Readiness & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Placement readiness circular gauge - spans 4 columns */}
        <div className="lg:col-span-4 flex">
          <DashboardCard 
            title="Placement Readiness Index" 
            subtitle="AI placement forecast rating"
            className="w-full flex flex-col justify-center items-center"
          >
            <PlacementGauge score={82} />
          </DashboardCard>
        </div>

        {/* Recent activity timeline - spans 8 columns */}
        <div className="lg:col-span-8 flex">
          <DashboardCard 
            title="Recent Academic Activity" 
            subtitle="Chronological feed of assessments and tasks"
            className="w-full"
          >
            <RecentActivity activities={recentActivityData} />
          </DashboardCard>
        </div>

      </div>

      {/* Quick Action navigation panels */}
      <div>
        <h3 className="font-heading font-extrabold text-lg text-slate-800 dark:text-white tracking-tight mb-4 select-none">
          Quick Workspaces
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickActionsData.map((action, i) => (
            <QuickActionCard
              key={i}
              title={action.title}
              description={action.description}
              actionLabel={action.actionLabel}
              path={action.path}
              color={action.color}
            />
          ))}
        </div>
      </div>

    </div>
  );
};

export default DashboardHome;
