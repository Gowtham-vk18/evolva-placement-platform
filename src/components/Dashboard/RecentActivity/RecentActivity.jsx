import React from 'react';
import { BookOpen, FileText, CheckSquare, Video, Award, Sparkles } from 'lucide-react';

const iconsMap = {
  course: BookOpen,
  resume: FileText,
  quiz: CheckSquare,
  interview: Video,
  badge: Award,
};

const bgColorsMap = {
  course: 'bg-blue-50 dark:bg-blue-950/20 text-blue-500',
  resume: 'bg-amber-50 dark:bg-amber-950/20 text-amber-500',
  quiz: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500',
  interview: 'bg-rose-50 dark:bg-rose-950/20 text-rose-500',
  badge: 'bg-purple-50 dark:bg-purple-950/20 text-purple-500',
};

const RecentActivity = ({ activities = [] }) => {
  if (!activities.length) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-center select-none font-sans">
        <span className="text-xs font-bold text-slate-400">No activities tracked today.</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 font-sans">
      {activities.map((activity, index) => {
        const Icon = iconsMap[activity.type] || Sparkles;
        const colorClass = bgColorsMap[activity.type] || 'bg-slate-50 dark:bg-slate-800 text-slate-500';

        return (
          <div key={activity.id} className="relative flex gap-4 last:pb-0 group">
            {/* Timeline line connection */}
            {index < activities.length - 1 && (
              <div className="absolute left-5 top-10 bottom-[-20px] w-[1.5px] bg-slate-100 dark:bg-slate-850" />
            )}

            {/* Left side Icon sphere */}
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${colorClass}`}>
              <Icon className="h-4.5 w-4.5 stroke-[2]" />
            </div>

            {/* Right side activity descriptions */}
            <div className="flex-1 flex flex-col justify-center min-w-0 pb-1">
              <div className="flex justify-between items-baseline gap-2 mb-0.5 select-none">
                <h5 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 tracking-tight truncate">
                  {activity.title}
                </h5>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex-shrink-0">
                  {activity.time}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-405 text-slate-400 leading-normal font-medium max-w-md">
                {activity.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecentActivity;
