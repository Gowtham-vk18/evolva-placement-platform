import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../../components/Common/PageHeader/PageHeader';
import SearchBar from '../../components/Courses/SearchBar/SearchBar';
import CategoryTabs from '../../components/Courses/CategoryTabs/CategoryTabs';
import CourseFilters from '../../components/Courses/CourseFilters/CourseFilters';
import CourseCard from '../../components/Courses/CourseCard/CourseCard';
import EmptyState from '../../components/Common/EmptyState/EmptyState';
import { coursesData, categoriesData } from '../../constants/coursesData';
import { BookOpen, Sparkles } from 'lucide-react';

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [duration, setDuration] = useState('All');
  const [rating, setRating] = useState('All');

  // Reset all filters to default state
  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setDifficulty('All');
    setDuration('All');
    setRating('All');
  };

  const isFiltered = 
    searchQuery.trim() !== '' || 
    activeCategory !== 'All' || 
    difficulty !== 'All' || 
    duration !== 'All' || 
    rating !== 'All';

  // Filter course data based on active states
  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {
      // Category filter
      if (activeCategory !== 'All' && course.category !== activeCategory) {
        return false;
      }

      // Search Query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = course.title.toLowerCase().includes(query);
        const matchesDesc = course.description.toLowerCase().includes(query);
        const matchesInstructor = course.instructor.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesInstructor) {
          return false;
        }
      }

      // Difficulty filter
      if (difficulty !== 'All' && course.difficulty !== difficulty) {
        return false;
      }

      // Duration filter
      if (duration !== 'All' && course.durationCategory !== duration) {
        return false;
      }

      // Rating filter
      if (rating !== 'All') {
        const minRating = parseFloat(rating);
        if (course.rating < minRating) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, activeCategory, difficulty, duration, rating]);

  return (
    <div className="flex flex-col gap-6 font-sans select-none">
      {/* Page Header */}
      <PageHeader
        title="Courses"
        subtitle="Explore curated learning paths to improve your placement preparation."
        showDate={false}
      />

      {/* Top Search & Filter Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-5 shadow-sm flex flex-col gap-4">
        {/* Search input */}
        <div className="w-full">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            placeholder="Search courses by title, topic, or instructor..."
          />
        </div>

        {/* Category Pill Tabs */}
        <CategoryTabs
          categories={categoriesData}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Dropdown Filters row */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between flex-wrap gap-4">
          <CourseFilters
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            duration={duration}
            setDuration={setDuration}
            rating={rating}
            setRating={setRating}
            onResetFilters={handleResetFilters}
            isFiltered={isFiltered}
          />

          <div className="text-xs font-bold text-slate-400">
            Showing <span className="text-slate-800 dark:text-slate-200">{filteredCourses.length}</span> of {coursesData.length} courses
          </div>
        </div>
      </div>

      {/* Course Cards Grid or Empty State */}
      {filteredCourses.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState
          title="No courses found."
          description="We couldn't find any courses matching your search query or filter combination. Try clearing your filters or searching for another keyword."
          icon={BookOpen}
          actionLabel="Reset All Filters"
          onAction={handleResetFilters}
          className="my-4"
        />
      )}
    </div>
  );
};

export default Courses;
