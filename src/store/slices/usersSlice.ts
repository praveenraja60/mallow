import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { usersAPI, User, UsersResponse } from '@/services/api';

interface UsersState {
  users: User[];
  allUsers: User[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  total: number;
  perPage: number;
  searchQuery: string;
  viewMode: 'list' | 'card';
}

const initialState: UsersState = {
  users: [],
  allUsers: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  total: 0,
  perPage: 6,
  searchQuery: '',
  viewMode: (localStorage.getItem('viewMode') as 'list' | 'card') || 'card',
};

export const fetchAllUsers = createAsyncThunk('users/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const [page1, page2] = await Promise.all([usersAPI.getUsers(1), usersAPI.getUsers(2)]);
    return { users: [...page1.data, ...page2.data], total: page1.total, totalPages: page1.total_pages };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to fetch users');
  }
});

export const createUser = createAsyncThunk('users/create', async (userData: Partial<User>, { rejectWithValue }) => {
  try {
    const response = await usersAPI.createUser(userData);
    return { ...userData, id: response.id || Date.now(), avatar: `https://reqres.in/img/faces/${Math.floor(Math.random() * 12) + 1}-image.jpg` } as User;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to create user');
  }
});

export const updateUser = createAsyncThunk('users/update', async ({ id, userData }: { id: number; userData: Partial<User> }, { rejectWithValue }) => {
  try {
    await usersAPI.updateUser(id, userData);
    return { id, ...userData };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to update user');
  }
});

export const deleteUser = createAsyncThunk('users/delete', async (id: number, { rejectWithValue }) => {
  try {
    await usersAPI.deleteUser(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.error || 'Failed to delete user');
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setViewMode: (state, action: PayloadAction<'list' | 'card'>) => {
      state.viewMode = action.payload;
      localStorage.setItem('viewMode', action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.allUsers = action.payload.users;
        state.total = action.payload.users.length;
        state.totalPages = Math.ceil(action.payload.users.length / state.perPage);
      })
      .addCase(fetchAllUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(createUser.fulfilled, (state, action) => { 
        state.allUsers.unshift(action.payload); 
        state.total = state.allUsers.length;
        state.totalPages = Math.ceil(state.allUsers.length / state.perPage);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.allUsers.findIndex(u => u.id === action.payload.id);
        if (idx !== -1) state.allUsers[idx] = { ...state.allUsers[idx], ...action.payload };
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.allUsers = state.allUsers.filter(u => u.id !== action.payload);
        state.total = state.allUsers.length;
        state.totalPages = Math.ceil(state.allUsers.length / state.perPage);
        if (state.currentPage > state.totalPages && state.totalPages > 0) {
          state.currentPage = state.totalPages;
        }
      });
  },
});

export const { setSearchQuery, setCurrentPage, setViewMode } = usersSlice.actions;
export default usersSlice.reducer;
