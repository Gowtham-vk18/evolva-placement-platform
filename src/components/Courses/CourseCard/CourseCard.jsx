import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Clock, 
  Users, 
  BookOpen, 
  ArrowRight, 
  Code, 
  Coffee, 
  Network, 
  Database, 
  Brain, 
  Layout, 
  Cloud, 
  Cpu, 
  Wifi, 
  Layers, 
  Calculator, 
  UserCheck 
} from 'lucide-react';
import Avatar from '../../Common/Avatar/Avatar';

// Icon mapping helper
const iconMap = {
  Code,
  Coffee,
  Network,
  Database,
  Brain,
  Layout,
  Cloud,
  Cpu,
  Wifi,
  Layers,
  Calculator,
  UserCheck
};

const difficultyColorMap = {
  Beginner: 'bg-emerald-50 text-emerald-600 border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/40',
  Intermediate: 'bg-amber-50 text-amber-600 border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/40',
  Advanced: 'bg-rose-50 text-rose-600 border-rose-200/60 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800/40'
};

const CourseCard = ({ course }) => {
  const {
    id,
    title,
    description,
    instructor,
    duration,
    difficulty,
    rating,
    studentsEnrolled,
    progress = 0,
    category,
    gradient,
    iconName
  } = course;

  const Icon = iconMap[iconName] || BookOpen;
  const formattedEnrolled = studentsEnrolled >= 1000 ? `${(studentsEnrolled / 1000).toFixed(1)}k` : studentsEnrolled;
  const detailsUrl = `/courses/${id}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col justify-between group font-sans"
    >
      <div>
        {/* Course Thumbnail / Gradient Header Banner */}
        <Link to={detailsUrl} className="block relative h-36 bg-gradient-to-br overflow-hidden p-5 flex flex-col justify-between text-white select-none ${gradient}">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />

          {/* Subtle Background Pattern Circle */}
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />

          {/* Top Badges Header */}
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] uppercase tracking-widest font-extrabold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white">
              {category}
            </span>
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md ${difficultyColorMap[difficulty] || difficultyColorMap.Beginner}`}>
              {difficulty}
            </span>
          </div>

          {/* Banner Icon Illustration */}
          <div className="flex items-center gap-3 z-10">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
              <Icon className="h-5 w-5 stroke-[2]" />
            </div>
          </div>
        </Link>

        {/* Card Main Body */}
        <div className="p-5 flex flex-col gap-3">
          
          {/* Title Link */}
          <Link to={detailsUrl}>
            <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Instructor & Meta Details */}
          <div className="flex items-center justify-between pt-1 text-xs text-slate-500 dark:text-slate-400 font-semibold">
            <div className="flex items-center gap-2">
              <Avatar name={instructor} size="xs" />
              <span className="text-slate-700 dark:text-slate-300 text-xs font-bold truncate max-w-[110px]">
                {instructor}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-lg text-[11px]">
              <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
              <span>{rating}</span>
            </div>
          </div>

          {/* Meta Info Bar: Duration & Enrolled */}
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800/60 pt-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span>{duration}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-slate-400" />
              <span>{formattedEnrolled} students</span>
            </div>
          </div>

          {/* Progress Bar (if student has started) */}
          <div className="mt-1">
            <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-400 mb-1">
              <span>PROGRESS</span>
              <span className="text-slate-600 dark:text-slate-300 font-bold">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>

        </div>
      </div>

      {/* Card Action Footer */}
      <div className="p-5 pt-0">
        <Link 
          to={detailsUrl}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-primary hover:text-white dark:hover:bg-primary text-slate-700 dark:text-slate-200 text-xs font-extrabold flex items-center justify-center gap-2 transition-all duration-200 group-hover:bg-primary group-hover:text-white cursor-pointer select-none"
        >
          <span>{progress > 0 ? 'Continue Learning' : 'Start Course'}</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </motion.div>
  );
};

export default CourseCard;
