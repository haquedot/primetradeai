import Task from '../models/Task.js';

export const createTask = async (taskData) => {
  const task = new Task(taskData);
  await task.save();
  return task;
};

export const getTasksByUser = async (userId, filters = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const query = { userId };

  // Filter by status
  if (filters.status) {
    query.status = filters.status;
  }

  // Filter by priority
  if (filters.priority) {
    query.priority = filters.priority;
  }

  // Search in title and description
  if (filters.search) {
    query.$or = [
      { title: { $regex: filters.search, $options: 'i' } },
      { description: { $regex: filters.search, $options: 'i' } },
    ];
  }

  const tasks = await Task.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Task.countDocuments(query);

  return {
    data: tasks,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

export const getTaskById = async (taskId, userId) => {
  const task = await Task.findOne({ _id: taskId, userId });
  if (!task) {
    throw new Error('Task not found');
  }
  return task;
};

export const updateTask = async (taskId, userId, updateData) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId },
    updateData,
    { new: true, runValidators: true }
  );

  if (!task) {
    throw new Error('Task not found');
  }

  return task;
};

export const deleteTask = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({ _id: taskId, userId });
  if (!task) {
    throw new Error('Task not found');
  }
  return task;
};
