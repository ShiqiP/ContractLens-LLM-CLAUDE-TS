import { createBrowserRouter } from 'react-router-dom';
import AuthPage from '../features/auth/components/AuthPage';
import DashboardPage from '../features/dashboard/components/DashboardPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthPage />,
  },
  {
    path: '/dashboard',
    element: <DashboardPage />,
  },
]);
