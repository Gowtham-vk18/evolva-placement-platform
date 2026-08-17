import React, { useState, useEffect, useRef } from 'react';
import { Menu, Bell, Search, Sparkles } from 'lucide-react';
import Breadcrumb from '../../Common/Breadcrumb/Breadcrumb';
import SearchBar from '../../Common/SearchBar/SearchBar';
import Avatar from '../../Common/Avatar/Avatar';
import ThemeToggle from '../../Common/ThemeToggle/ThemeToggle';
import NotificationPanel from '../NotificationPanel/NotificationPanel';
import { notificationsData } from '../../../constants/dashboardData';
import { useAuth } from '../../../hooks/useAuth';

const TopNavbar = ({ isCollapsed, setIsMobileOpen }) => {
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // Monitor scroll for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor clicks outside notification dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Count unread notifications
  const unreadCount = notificationsData.filter((n) => !n.read).length;

  return (
    <header
      className={`fixed top-0 right-0 z-20 h-16 flex items-center justify-between px-6 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 shadow-sm'
          : 'bg-slate-50/50 dark:bg-slate-950/20'
      } ${isCollapsed ? 'md:left-20' : 'md:left-64'} left-0`}
    >
      {/* Left side: Hamburger Trigger + Breadcrumb */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="md:hidden p-2 text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          aria-label="Open sidebar menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block">
          <Breadcrumb />
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-4">
        {/* Search Bar - Desktop Only */}
        <div className="hidden lg:block">
          <SearchBar />
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notification Bell Dropdown Trigger */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl text-slate-500 hover:text-slate-850 hover:bg-slate-100 dark:text-slate-405 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer border border-transparent hover:border-slate-200/40 dark:hover:border-slate-700/60"
            aria-label="Open notifications list"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 border border-white dark:border-slate-900" />
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 z-50">
              <NotificationPanel
                notifications={notificationsData}
                onClose={() => setShowNotifications(false)}
              />
            </div>
          )}
        </div>

        {/* Separator Line */}
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

        {/* Profile Avatar & Greeting */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex flex-col text-right select-none font-sans">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
              {user?.fullName?.split(' ')[0] || user?.name || 'Gowtham'}
            </span>
            <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none mt-0.5">
              {user?.role || 'Student'}
            </span>
          </div>
          <Avatar name={user?.fullName || user?.name || 'Gowtham'} size="md" />
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
