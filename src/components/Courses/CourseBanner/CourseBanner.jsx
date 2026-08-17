import React from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Clock, 
  Users, 
  BookOpen, 
  ArrowRight, 
  Award,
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

const iconMap = {
  Code, Coffee, Network, Database, Brain, Layout, Cloud, Cpu, Wifi, Layers, Calculator, UserCheck
};

const difficultyColorMap = {
  Beginner: 'bg-emerald-50 text-emerald-600 border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/40',
  Intermediate: 'bg-amber-50 text-amber-600 border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/40',
  Advanced: 'bg-rose-50 text-rose-600 border-rose-200/60 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800/40'
};

const CourseBanner = ({ course }) => {
  const {
    title,
    description,
    instructor,
    duration,
    difficulty,
    rating,
    studentsEnrolled,
    category,
    gradient,
    iconName,
    progress = 0
  } = course;

  const Icon = iconMap[iconName] || BookOpen;
  const formattedEnrolled = studentsEnrolled >= 1000 ? `${(studentsEnrolled / 1000).toFixed(1)}k` : studentsEnrolled;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm flex flex-col lg:flex-row items-stretch select-none font-sans"
    >
      {/* Banner Thumbnail Block */}
      <div className={`relative lg:w-72 min-h-[200px] bg-gradient-to-br ${gradient} p-6 flex flex-col justify-between text-white overflow-hidden flex-shrink-0`}>
        <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between z-10">
          <span className="text-xs uppercase tracking-widest font-extrabold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
            {category}
          </span>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md ${difficultyColorMap[difficulty]}`}>
            {difficulty}
          </span>
        </div>

        <div className="z-10 my-4 flex items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg">
            <Icon className="h-10 w-10 stroke-[1.8] text-white" />
          </div>
        </div>

        <div className="z-10 text-xs font-bold text-white/80 text-center">
          Evolva Placement Track
        </div>
      </div>

      {/* Main Details Body */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Header & Badges Row */}
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-xl text-xs">
              <Star className="h-4 w-4 fill-amber-400 stroke-amber-400" />
              <span>{rating} Rating</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold text-xs">
              <Users className="h-4 w-4 text-slate-400" />
              <span>{formattedEnrolled} Students Enrolled</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold text-xs">
              <Clock className="h-4 w-4 text-slate-400" />
              <span>{duration} Total Duration</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-800 dark:text-white tracking-tight mb-2">
            {title}
          </h1>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-3xl">
            {description}
          </p>
        </div>

        {/* Footer Meta & CTA */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar name={instructor} size="md" />
            <div className="flex flex-col">
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {instructor}
              </span>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Corporate Lead Instructor
              </span>
            </div>
          </div>

          <button 
            className="py-3 px-6 rounded-2xl bg-primary hover:bg-primary/90 text-white text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>{progress > 0 ? 'Continue Learning' : 'Start Course'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseBanner;
