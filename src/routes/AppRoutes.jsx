import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Pages
import Landing from '../pages/Landing/Landing';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import ForgotPassword from '../pages/ForgotPassword/ForgotPassword';
import DashboardHome from '../pages/Dashboard/DashboardHome';
import Courses from '../pages/Courses/Courses';
import CourseDetails from '../pages/CourseDetails/CourseDetails';
import ResumeAnalyzer from '../pages/ResumeAnalyzer/ResumeAnalyzer';
import ResumeResults from '../pages/ResumeResults/ResumeResults';
import DashboardPlaceholder from '../pages/Dashboard/DashboardPlaceholder';
import SkillGap from '../pages/SkillGap/SkillGap';

// Layouts and guards
import AuthLayout from '../components/Authentication/AuthLayout/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import { GuestRoute } from './GuestRoute';
import { ProtectedRoute } from './ProtectedRoute';

const router = createBrowserRouter([
  // Public Route
  {
    path: '/',
    element: <Landing />,
  },

  // Guest Only Routes
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: '/login',
            element: <Login />,
          },
          {
            path: '/register',
            element: <Register />,
          },
          {
            path: '/forgot-password',
            element: <ForgotPassword />,
          },
        ],
      },
    ],
  },

  // Protected Dashboard Workspace Routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: '/dashboard',
            element: <DashboardHome />,
          },
          {
            path: '/profile',
            element: <DashboardPlaceholder />,
          },
          {
            path: '/courses',
            element: <Courses />,
          },
          {
            path: '/courses/:id',
            element: <CourseDetails />,
          },
          {
            path: '/resume-analyzer',
            element: <ResumeAnalyzer />,
          },
          {
            path: '/resume-analyzer/results',
            element: <ResumeResults />,
          },
          {
            path: '/skill-gap',
            element: <SkillGap />,
          },
          {
            path: '/mock-interview',
            element: <DashboardPlaceholder />,
          },
          {
            path: '/placement-prediction',
            element: <DashboardPlaceholder />,
          },
          {
            path: '/recommendations',
            element: <DashboardPlaceholder />,
          },
          {
            path: '/notifications',
            element: <DashboardPlaceholder />,
          },
          {
            path: '/settings',
            element: <DashboardPlaceholder />,
          },
        ],
      },
    ],
  },
], {
  future: {
    v7_relativeSplatPath: true,
  },
});

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
