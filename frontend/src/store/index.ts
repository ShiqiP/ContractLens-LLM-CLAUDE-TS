import { configureStore } from '@reduxjs/toolkit';
import authSlice from '../features/auth/slices/authSlice';
import dashboardSlice from '../features/dashboard/slices/dashboardSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    dashboard: dashboardSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;