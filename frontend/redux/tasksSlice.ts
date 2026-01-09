import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

interface TasksState {
  items: Task[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  filters: {
    status?: string;
    priority?: string;
    search?: string;
  };
}

const initialState: TasksState = {
  items: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  },
  filters: {},
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setTasks: (
      state,
      action: PayloadAction<{
        data: Task[];
        pagination: { page: number; limit: number; total: number; pages: number };
      }>
    ) => {
      state.items = action.payload.data;
      state.pagination = action.payload.pagination;
      state.error = null;
    },
    addTask: (state, action: PayloadAction<Task>) => {
      state.items.unshift(action.payload);
      state.pagination.total += 1;
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.items.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t._id !== action.payload);
      state.pagination.total -= 1;
    },
    setFilters: (
      state,
      action: PayloadAction<{ status?: string; priority?: string; search?: string }>
    ) => {
      state.filters = action.payload;
      state.pagination.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setTasks,
  addTask,
  updateTask,
  deleteTask,
  setFilters,
  setPage,
  clearError,
} = tasksSlice.actions;

export default tasksSlice.reducer;
