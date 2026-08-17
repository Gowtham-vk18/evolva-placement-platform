import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Sparkles, LogOut, LayoutDashboard, UserCheck, BookOpen, GraduationCap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const PlaceholderDashboard = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/profile':
        return 'Profile Dashboard';
      case '/courses':
        return 'Curated Courses';
      default:
        return 'Placement Intelligence';
    }
  };

  const activeLinkClass = "flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-bold text-sm transition-all";
  const inactiveLinkClass = "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100 hover:text-slate-900 text-slate-600 font-semibold text-sm transition-all";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-100 shadow-sm flex items-center justify-between px-6 z-30">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-tr from-primary to-secondary p-1.5 rounded-lg text-white shadow-md">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-heading font-extrabold text-lg tracking-tight text-slate-800 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            EVOLVA
          </span>
        </Link>

        {/* User Info & Logout */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-bold text-slate-800">{user?.fullName || user?.name || 'Student Portal'}</span>
            <span className="text-[10px] font-extrabold text-slate-450 uppercase text-slate-400">{user?.role || 'User'}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-bold text-sm flex items-center justify-center shadow-md select-none">
            {((user?.fullName || user?.name || 'S').charAt(0)).toUpperCase()}
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
            aria-label="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex pt-16 min-h-screen">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-100 hidden md:block p-4 flex flex-col justify-between">
          <div className="flex flex-col gap-1.5">
            <Link 
              to="/dashboard"
              className={location.pathname === '/dashboard' ? activeLinkClass : inactiveLinkClass}
            >
              <LayoutDashboard className="h-4.5 w-4.5" />
              <span>Placement Dashboard</span>
            </Link>
            <Link 
              to="/courses"
              className={location.pathname === '/courses' ? activeLinkClass : inactiveLinkClass}
            >
              <BookOpen className="h-4.5 w-4.5" />
              <span>Recommended Courses</span>
            </Link>
            <Link 
              to="/profile"
              className={location.pathname === '/profile' ? activeLinkClass : inactiveLinkClass}
            >
              <UserCheck className="h-4.5 w-4.5" />
              <span>User Profile</span>
            </Link>
          </div>

          {/* Bottom user details brief */}
          <div className="border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400 select-none">
            <span>EVOLVA v1.0.0</span>
          </div>
        </aside>

        {/* Center Panel Workspace */}
        <main className="flex-1 p-6 sm:p-10">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            {/* Page Header */}
            <div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                {getPageTitle()}
              </h2>
              <p className="text-sm font-medium text-slate-500 mt-1">
                You are currently viewing a simulated module placeholder path.
              </p>
            </div>

            {/* Banner Workspace card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm flex flex-col sm:flex-row items-center gap-6"
            >
              {/* Left Logo sphere */}
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <Sparkles className="h-8 w-8 text-primary animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Authentication Verified Successfully!
                </h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed mt-1">
                  Welcome to EVOLVA. This workspace path was unlocked using the `ProtectedRoute` component gate, verifying active token structures stored locally.
                </p>
              </div>
            </motion.div>

            {/* Simulated Data Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 select-none">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[140px]">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">MOCK INTERVIEWS</span>
                  <GraduationCap className="h-5 w-5 text-indigo-500" />
                </div>
                <div className="mt-4">
                  <span className="block text-2xl font-extrabold text-slate-800">4 Completed</span>
                  <span className="text-[11px] font-semibold text-emerald-600 block mt-1">Avg Score: 86%</span>
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[140px]">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">RESUME SCANS</span>
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <div className="mt-4">
                  <span className="block text-2xl font-extrabold text-slate-800">2 Analyses</span>
                  <span className="text-[11px] font-semibold text-slate-500 block mt-1">Current ATS Score: 92/100</span>
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[140px]">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">PRED LEVEL</span>
                  <Sparkles className="h-5 w-5 text-amber-500" />
                </div>
                <div className="mt-4">
                  <span className="block text-2xl font-extrabold text-slate-800">Tier-1 Fit</span>
                  <span className="text-[11px] font-semibold text-indigo-650 text-indigo-500 block mt-1">Offer Odds: High</span>
                </div>
              </div>
            </div>

            {/* Mobile Nav links summary view */}
            <div className="md:hidden flex flex-wrap gap-3 mt-4 border-t border-slate-100 pt-6">
              <Link to="/dashboard" className="px-4 py-2 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50">Dashboard</Link>
              <Link to="/courses" className="px-4 py-2 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50">Courses</Link>
              <Link to="/profile" className="px-4 py-2 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50">Profile</Link>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
};

export default PlaceholderDashboard;
