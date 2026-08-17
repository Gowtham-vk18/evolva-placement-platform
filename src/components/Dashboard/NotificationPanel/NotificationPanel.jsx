import React from 'react';
import { Bell, Sparkles, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const typeIcons = {
  alert: Bell,
  tip: Sparkles,
  recommendation: Sparkles,
  reminder: Info,
  status: CheckCircle2,
};

const badgeColors = {
  alert: 'bg-rose-100 text-rose-600 dark:bg-rose-950/30 dark:text-rose-450',
  tip: 'bg-amber-100 text-amber-600 dark:bg-amber-950/30 dark:text-amber-450',
  recommendation: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-450',
  reminder: 'bg-blue-100 text-blue-600 dark:bg-blue-950/30 dark:text-blue-450',
  status: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-450',
};

const NotificationPanel = ({ notifications = [], onClose }) => {
  const displayNotifications = notifications.slice(0, 5);

  return (
    <div className="w-[320px] sm:w-[360px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-xl overflow-hidden font-sans select-none z-50">
      {/* Panel Header */}
      <div className="px-5 py-4 border-b border-slate-50 dark:border-slate-800/60 flex items-center justify-between">
        <span className="font-heading font-extrabold text-sm text-slate-800 dark:text-white tracking-tight">
          Notifications
        </span>
        <Link
          to="/notifications"
          onClick={onClose}
          className="text-[10px] font-extrabold uppercase tracking-wider text-primary hover:text-secondary transition-colors"
        >
          View All
        </Link>
      </div>

      {/* Notifications List */}
      <div className="max-h-[340px] overflow-y-auto no-scrollbar">
        {displayNotifications.length === 0 ? (
          <div className="py-8 text-center text-xs font-semibold text-slate-400">
            No notifications available.
          </div>
        ) : (
          displayNotifications.map((notif) => {
            const Icon = typeIcons[notif.type] || Bell;
            const badgeClass = badgeColors[notif.type] || 'bg-slate-100 text-slate-600';

            return (
              <div
                key={notif.id}
                className={`px-5 py-3.5 border-b border-slate-50 dark:border-slate-800/30 hover:bg-slate-50 dark:hover:bg-slate-850/50 flex gap-3 transition-colors last:border-b-0 cursor-pointer ${
                  !notif.read ? 'bg-primary/5 dark:bg-primary/5' : ''
                }`}
              >
                {/* Left side circular badge */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${badgeClass}`}>
                  <Icon className="h-4 w-4" />
                </div>

                {/* Right side titles & content */}
                <div className="flex-1 flex flex-col justify-center min-w-0">
                  <div className="flex justify-between items-baseline gap-2 mb-0.5">
                    <span className="font-extrabold text-xs text-slate-850 dark:text-slate-200 tracking-tight truncate">
                      {notif.title}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 whitespace-nowrap">
                      {notif.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed truncate">
                    {notif.description}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Footer bar */}
      <Link
        to="/notifications"
        onClick={onClose}
        className="block text-center py-3 bg-slate-50 dark:bg-slate-850 border-t border-slate-100/50 dark:border-slate-800/40 text-[10px] font-bold text-slate-550 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
      >
        Mark all as read
      </Link>
    </div>
  );
};

export default NotificationPanel;
