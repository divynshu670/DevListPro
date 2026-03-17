import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'favorites',
  initialState: [] as any[],
  reducers: {
    addFavorite: (state, action) => {
      if (!state.find(i => i.id === action.payload.id)) {
        state.push(action.payload);
      }
    },
    removeFavorite: (state, action) =>
      state.filter(i => i.id !== action.payload.id),
    setFavorites: (_, action) => action.payload || [],
  },
});

export const { addFavorite, removeFavorite, setFavorites } = slice.actions;
export default slice.reducer;