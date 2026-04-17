import { createBrowserRouter, Navigate } from 'react-router-dom';
import DashboardPage from '@/features/dashboard/DashboardPage/DashboardPage';
import AnalystPage from '@/features/analyst/AnalystPage/AnalystPage';
import ProjectsPage from '@/features/projects/ProjectsPage/ProjectsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />,
  },
  {
    path: '/analyst',
    element: <AnalystPage />,
  },
  {
    path: '/projects',
    element: <ProjectsPage />,
  },
  {
    path: '/dashboard',
    element: <Navigate to="/" replace />,
  },
]);
