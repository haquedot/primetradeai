'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { tasksAPI } from '@/services/api';
import {
  setTasks,
  addTask,
  updateTask,
  deleteTask,
  setLoading,
  setError,
  setFilters,
  setPage,
  clearError,
} from '@/redux/tasksSlice';
import { RootState, AppDispatch } from '@/redux/store';

export const useTasks = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error, pagination, filters } = useSelector(
    (state: RootState) => state.tasks
  );

  const fetchTasks = useCallback(
    async (
      page?: number,
      filters?: { status?: string; priority?: string; search?: string }
    ) => {
      dispatch(setLoading(true));
      try {
        const response = await tasksAPI.getAll({
          page: page || pagination.page,
          limit: pagination.limit,
          ...filters,
        });
        dispatch(setTasks(response.data));
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Failed to fetch tasks';
        dispatch(setError(errorMsg));
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, pagination.page, pagination.limit]
  );

  const createTask = useCallback(
    async (data: {
      title: string;
      description?: string;
      priority?: string;
      dueDate?: string;
    }) => {
      dispatch(setLoading(true));
      try {
        const response = await tasksAPI.create(data);
        dispatch(addTask(response.data.task));
        return response.data.task;
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Failed to create task';
        dispatch(setError(errorMsg));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const updateTaskItem = useCallback(
    async (
      id: string,
      data: {
        title?: string;
        description?: string;
        status?: string;
        priority?: string;
        dueDate?: string;
      }
    ) => {
      dispatch(setLoading(true));
      try {
        const response = await tasksAPI.update(id, data);
        dispatch(updateTask(response.data.task));
        return response.data.task;
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Failed to update task';
        dispatch(setError(errorMsg));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const deleteTaskItem = useCallback(
    async (id: string) => {
      dispatch(setLoading(true));
      try {
        await tasksAPI.delete(id);
        dispatch(deleteTask(id));
      } catch (err: any) {
        const errorMsg =
          err.response?.data?.message || 'Failed to delete task';
        dispatch(setError(errorMsg));
        throw err;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const applyFilters = useCallback(
    (newFilters: { status?: string; priority?: string; search?: string }) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch]
  );

  const changePage = useCallback(
    (page: number) => {
      dispatch(setPage(page));
    },
    [dispatch]
  );

  const handleClearError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    items,
    loading,
    error,
    pagination,
    filters,
    fetchTasks,
    createTask,
    updateTask: updateTaskItem,
    deleteTask: deleteTaskItem,
    applyFilters,
    changePage,
    clearError: handleClearError,
  };
};
