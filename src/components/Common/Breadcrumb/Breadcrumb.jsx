import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const pathLabels = {
  dashboard: 'Dashboard',
  profile: 'Profile',
  courses: 'Courses',
  'resume-analyzer': 'Resume Analyzer',
  'skill-gap': 'Skill Gap',
  'mock-interview': 'Mock Interview',
  'placement-prediction': 'Placement Prediction',
  recommendations: 'AI Recommendations',
  notifications: 'Notifications',
  settings: 'Settings',
};

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none font-sans" aria-label="Breadcrumb">
      <Link 
        to="/dashboard" 
        className="flex items-center gap-1 hover:text-primary dark:hover:text-primary transition-colors duration-200"
      >
        <Home className="h-3.5 w-3.5" />
      </Link>
      
      {pathnames.map((value, index) => {
        const isLast = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const label = pathLabels[value] || value.charAt(0).toUpperCase() + value.slice(1);

        return (
          <div key={to} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
            {isLast ? (
              <span className="text-slate-800 dark:text-slate-200 font-bold">
                {label}
              </span>
            ) : (
              <Link 
                to={to} 
                className="hover:text-primary dark:hover:text-primary transition-colors duration-200"
              >
                {label}
              </Link>
            )}
          </div>
        );
      })}

      {/* If looking at home dashboard itself, add Home/Home breadcrumb tail */}
      {pathnames.length === 1 && pathnames[0] === 'dashboard' && (
        <div className="flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
          <span className="text-slate-800 dark:text-slate-200 font-bold">
            Home
          </span>
        </div>
      )}
    </nav>
  );
};

export default Breadcrumb;
