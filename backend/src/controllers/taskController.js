import { asyncHandler } from '../utils/error.js';
import {
  createTask,
  getTasksByUser,
  getTaskById,
  updateTask,
  deleteTask,
} from '../services/taskService.js';

export const create = asyncHandler(async (req, res) => {
  const { title, description, priority, dueDate } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: 'Title is required',
    });
  }

  const task = await createTask({
    title,
    description,
    priority: priority || 'medium',
    dueDate,
    userId: req.userId,
  });

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    task,
  });
});

export const getAll = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, priority, search } = req.query;

  const filters = {};
  if (status) filters.status = status;
  if (priority) filters.priority = priority;
  if (search) filters.search = search;

  const result = await getTasksByUser(
    req.userId,
    filters,
    parseInt(page),
    parseInt(limit)
  );

  res.json({
    success: true,
    ...result,
  });
});

export const getOne = asyncHandler(async (req, res) => {
  const task = await getTaskById(req.params.id, req.userId);

  res.json({
    success: true,
    task,
  });
});

export const update = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  const updateData = {};
  if (title !== undefined) updateData.title = title;
  if (description !== undefined) updateData.description = description;
  if (status !== undefined) updateData.status = status;
  if (priority !== undefined) updateData.priority = priority;
  if (dueDate !== undefined) updateData.dueDate = dueDate;

  if (Object.keys(updateData).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one field to update',
    });
  }

  const task = await updateTask(req.params.id, req.userId, updateData);

  res.json({
    success: true,
    message: 'Task updated successfully',
    task,
  });
});

export const remove = asyncHandler(async (req, res) => {
  const task = await deleteTask(req.params.id, req.userId);

  res.json({
    success: true,
    message: 'Task deleted successfully',
    task,
  });
});
