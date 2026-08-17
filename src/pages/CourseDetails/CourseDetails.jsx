import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowLeft, BookOpen } from 'lucide-react';
import CourseBanner from '../../components/Courses/CourseBanner/CourseBanner';
import CourseInfo from '../../components/Courses/CourseInfo/CourseInfo';
import ModuleList from '../../components/Courses/ModuleList/ModuleList';
import CourseSidebar from '../../components/Courses/CourseSidebar/CourseSidebar';
import CourseCard from '../../components/Courses/CourseCard/CourseCard';
import { getCourseById, getRelatedCourses } from '../../constants/coursesData';

const CourseDetails = () => {
  const { id } = useParams();
  const course = getCourseById(id);
  const relatedCourses = getRelatedCourses(course.id, course.category);

  // Scroll to top when course ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-6 font-sans select-none"
    >
      {/* Top Navigation & Back Button Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors py-1.5 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Courses</span>
        </Link>

        {/* Custom Breadcrumb Tail */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <Link to="/dashboard" className="hover:text-primary transition-colors">
            Dashboard
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
          <Link to="/courses" className="hover:text-primary transition-colors">
            Courses
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
          <span className="text-slate-800 dark:text-slate-200 font-bold truncate max-w-[150px]">
            {course.title}
          </span>
        </div>
      </div>

      {/* Main Course Banner Header */}
      <CourseBanner course={course} />

      {/* Responsive Content Grid: Desktop (8 cols main + 4 cols sidebar), Tablet/Mobile (stacked) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Column (8 cols desktop) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <CourseInfo course={course} />
          <ModuleList modules={course.modules} />
        </div>

        {/* Sticky Right Sidebar Column (4 cols desktop, stacked on mobile) */}
        <div className="lg:col-span-4 w-full">
          <CourseSidebar course={course} />
        </div>
      </div>

      {/* Bottom Section: Related Courses */}
      <div className="mt-6 pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="h-5 w-5 text-indigo-500" />
          <h2 className="font-heading font-extrabold text-xl text-slate-800 dark:text-white tracking-tight">
            Related Learning Paths
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedCourses.map((relCourse) => (
            <CourseCard key={relCourse.id} course={relCourse} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default CourseDetails;
