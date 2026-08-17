import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, LogOut, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { sidebarNavigation } from '../../../constants/navigation';
import { useAuth } from '../../../hooks/useAuth';

const Sidebar = ({ 
  isCollapsed, 
  setIsCollapsed, 
  isMobileOpen, 
  setIsMobileOpen 
}) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      setIsMobileOpen(false);
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800/80 font-sans shadow-sm select-none">
      
      {/* Top Section: Logo + Collapse Button */}
      <div className="p-5 flex items-center justify-between border-b border-slate-50 dark:border-slate-850/40">
        <Link 
          to="/dashboard" 
          onClick={() => setIsMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <div className="bg-gradient-to-tr from-primary to-secondary p-2 rounded-xl text-white shadow-md shadow-primary/10 group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          {(!isCollapsed || isMobileOpen) && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-heading font-extrabold text-lg tracking-tight text-slate-800 dark:text-white bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            >
              EVOLVA
            </motion.span>
          )}
        </Link>

        {/* Mobile close menu button */}
        {isMobileOpen && (
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        {/* Desktop Collapse Trigger */}
        {!isMobileOpen && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Center Section: Navigation Links */}
      <div className="flex-1 py-6 px-3 overflow-y-auto no-scrollbar flex flex-col gap-1">
        {sidebarNavigation.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;

          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileOpen(false)}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-primary/10 text-primary font-bold text-sm'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-white text-slate-500 dark:text-slate-400 font-semibold text-sm'
              }`}
            >
              {/* Active Indicator Pillar */}
              {isActive && (
                <motion.div 
                  layoutId="sidebarActivePillar"
                  className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary rounded-r-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              
              <Icon className={`h-4.5 w-4.5 flex-shrink-0 ${isActive ? 'text-primary' : 'text-slate-450 dark:text-slate-400'}`} />
              
              {(!isCollapsed || isMobileOpen) && (
                <motion.span
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="truncate"
                >
                  {link.label}
                </motion.span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Bottom Section: User Brief & Logout */}
      <div className="p-4 border-t border-slate-50 dark:border-slate-850/40 flex flex-col gap-3">
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-500 hover:text-rose-600 dark:hover:text-rose-450 transition-all font-semibold text-sm cursor-pointer w-full text-left"
        >
          <LogOut className="h-4.5 w-4.5 flex-shrink-0 text-rose-550 dark:text-rose-400" />
          {(!isCollapsed || isMobileOpen) && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Logout
            </motion.span>
          )}
        </button>

        {/* User Info footer display */}
        {(!isCollapsed || isMobileOpen) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 px-2 pt-2 border-t border-slate-50 dark:border-slate-850/20"
          >
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                {user?.fullName || user?.name || 'Student Portal'}
              </span>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider truncate">
                {user?.branch || 'Evolva Student'}
              </span>
            </div>
          </motion.div>
        )}
      </div>

    </div>
  );

  return (
    <>
      {/* Mobile Backdrop & Drawer Wrapper */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            {/* Slide-out Drawer */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-64 z-50 md:hidden h-screen"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Standard Sidebar Panel */}
      <aside 
        className={`hidden md:block h-screen fixed top-0 left-0 z-30 transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export default Sidebar;
