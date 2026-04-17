import { configureStore } from '@reduxjs/toolkit';
import authSlice from '../features/auth/slices/authSlice';
import dashboardSlice from '../features/dashboard/slices/dashboardSlice';
import analystSlice from '../features/analyst/slices/analystSlice';
import projectsSlice from '../features/projects/slices/projectsSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    dashboard: dashboardSlice,
    analyst: analystSlice,
    projects: projectsSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;