import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsersApi } from '../api/userApi';

interface State {
  data: any[];
  page: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
}

const initialState: State = {
  data: [],
  page: 1,
  loading: false,
  error: null,
  hasMore: true,
};

export const fetchUsers = createAsyncThunk(
  'users/fetch',
  async (page: number) => await fetchUsersApi(page)
);

const slice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    hydrateUsers: (state, action) => {
      state.data = action.payload || [];
    },
    resetUsers: state => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending, s => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchUsers.fulfilled, (s, a) => {
        s.loading = false;

        if (a.payload.length === 0) {
          s.hasMore = false;
        } else {
          s.data = [...s.data, ...a.payload];
          s.page += 1;
        }
      })
      .addCase(fetchUsers.rejected, s => {
        s.loading = false;
        s.error = 'Failed to fetch data';
      });
  },
});

export const { hydrateUsers, resetUsers } = slice.actions;
export default slice.reducer;