import { configureStore } from '@reduxjs/toolkit';
import users from './userSlice';
import favorites from './favoriteSlice';

export const store = configureStore({
  reducer: { users, favorites },
});

export type RootState = ReturnType<typeof store.getState>;