import {
  LayoutDashboard,
  BookOpen,
  Files,
  Target,
  Video,
  BrainCircuit,
  Sparkles,
  Bell,
  User,
  Settings,
  LogOut
} from 'lucide-react';

export const sidebarNavigation = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Courses',
    path: '/courses',
    icon: BookOpen,
  },
  {
    label: 'Resume Analyzer',
    path: '/resume-analyzer',
    icon: Files,
  },
  {
    label: 'Skill Gap',
    path: '/skill-gap',
    icon: Target,
  },
  {
    label: 'Mock Interview',
    path: '/mock-interview',
    icon: Video,
  },
  {
    label: 'Placement Prediction',
    path: '/placement-prediction',
    icon: BrainCircuit,
  },
  {
    label: 'AI Recommendations',
    path: '/recommendations',
    icon: Sparkles,
  },
  {
    label: 'Notifications',
    path: '/notifications',
    icon: Bell,
  },
  {
    label: 'Profile',
    path: '/profile',
    icon: User,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  }
];
