import {
  FileText,
  Target,
  BrainCircuit,
  BookOpen,
  Video,
  CheckSquare
} from 'lucide-react';

export const statCardsData = [
  {
    title: 'Resume Score',
    value: '88',
    unit: '%',
    icon: FileText,
    trend: '+3.5% this week',
    trendType: 'up',
    colorClass: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30'
  },
  {
    title: 'Skill Score',
    value: '76',
    unit: '%',
    icon: Target,
    trend: '+2.1% from last month',
    trendType: 'up',
    colorClass: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
  },
  {
    title: 'Placement Probability',
    value: '82',
    unit: '%',
    icon: BrainCircuit,
    trend: 'Excellent progress',
    trendType: 'up',
    colorClass: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
  },
  {
    title: 'Courses Completed',
    value: '12',
    unit: '',
    icon: BookOpen,
    trend: '2 active courses',
    trendType: 'neutral',
    colorClass: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30'
  },
  {
    title: 'Mock Interviews',
    value: '8',
    unit: '',
    icon: Video,
    trend: '+1 scheduled tomorrow',
    trendType: 'up',
    colorClass: 'text-rose-500 bg-rose-50 dark:bg-rose-950/30'
  },
  {
    title: "Today's Goal",
    value: '3',
    unit: ' Tasks',
    icon: CheckSquare,
    trend: '1/3 tasks completed',
    trendType: 'neutral',
    colorClass: 'text-sky-500 bg-sky-50 dark:bg-sky-950/30'
  }
];

export const learningProgressData = [
  { day: 'Mon', hours: 2.5, completed: 1 },
  { day: 'Tue', hours: 4.0, completed: 2 },
  { day: 'Wed', hours: 1.5, completed: 0 },
  { day: 'Thu', hours: 3.5, completed: 3 },
  { day: 'Fri', hours: 5.0, completed: 2 },
  { day: 'Sat', hours: 2.0, completed: 1 },
  { day: 'Sun', hours: 3.0, completed: 2 }
];

export const skillOverviewData = [
  { skill: 'Python & DSA', percentage: 90, level: 'Advanced' },
  { skill: 'SQL & Database', percentage: 85, level: 'Advanced' },
  { skill: 'React & Web Frontend', percentage: 80, level: 'Intermediate' },
  { skill: 'Machine Learning Basics', percentage: 70, level: 'Intermediate' },
  { skill: 'System Design', percentage: 60, level: 'Intermediate' },
  { skill: 'Communication & Interview', percentage: 75, level: 'Advanced' }
];

export const recentActivityData = [
  {
    id: 1,
    title: 'Completed Python Basics',
    description: 'Scored 92% on basic python loops and lists assessment.',
    time: '2 hours ago',
    type: 'course'
  },
  {
    id: 2,
    title: 'Resume ATS Optimizer Scan',
    description: 'Uploaded resume.pdf. Identified 3 formatting errors and 5 missing keywords.',
    time: '5 hours ago',
    type: 'resume'
  },
  {
    id: 3,
    title: 'Finished SQL Subqueries Quiz',
    description: 'Scored 100% in database intermediate challenges.',
    time: 'Yesterday',
    type: 'quiz'
  },
  {
    id: 4,
    title: 'Completed Mock Interview',
    description: 'AI Interview on Software Engineering basics. Overall feedback: Strong.',
    time: '2 days ago',
    type: 'interview'
  },
  {
    id: 5,
    title: 'Achievement Unlocked: Consistent Learner',
    description: 'Unlocked for studying 5 consecutive days on the platform.',
    time: '3 days ago',
    type: 'badge'
  }
];

export const notificationsData = [
  {
    id: 1,
    title: 'Upcoming Mock Interview',
    description: 'Scheduled with AI Interviewer on JavaScript & React at 3:00 PM tomorrow.',
    time: '1 hour ago',
    read: false,
    type: 'alert'
  },
  {
    id: 2,
    title: 'Resume Improvement Available',
    description: 'Add "System Design" to boost your ATS matching score by 7%.',
    time: '4 hours ago',
    read: false,
    type: 'tip'
  },
  {
    id: 3,
    title: 'New AI Recommendation',
    description: 'Based on your SQL score, we suggest taking the database indexing course.',
    time: 'Yesterday',
    read: true,
    type: 'recommendation'
  },
  {
    id: 4,
    title: 'Course Reminder',
    description: 'Continue your "Advanced Data Structures in C++" learning path.',
    time: '2 days ago',
    read: true,
    type: 'reminder'
  },
  {
    id: 5,
    title: 'Placement Probability Alert',
    description: 'Your probability score increased to 82%! You match 4 new job listings.',
    time: '3 days ago',
    read: true,
    type: 'status'
  }
];

export const quickActionsData = [
  {
    title: 'Analyze Resume',
    description: 'Upload your resume and get an ATS match score with visual feedback.',
    actionLabel: 'Scan Resume',
    path: '/resume-analyzer',
    color: 'from-blue-500 to-indigo-650 text-blue-500'
  },
  {
    title: 'Explore Courses',
    description: 'Custom learning pathways designed to fill academic and skill gaps.',
    actionLabel: 'Browse courses',
    path: '/courses',
    color: 'from-indigo-500 to-purple-650 text-indigo-500'
  },
  {
    title: 'Practice Interview',
    description: 'Take a conversational voice-based AI interview in your branch.',
    actionLabel: 'Start Interview',
    path: '/mock-interview',
    color: 'from-rose-500 to-pink-650 text-rose-500'
  },
  {
    title: 'Improve Skills',
    description: 'Assess coding, database, and system architecture competencies.',
    actionLabel: 'Assess Skills',
    path: '/skill-gap',
    color: 'from-emerald-500 to-teal-650 text-emerald-500'
  }
];
