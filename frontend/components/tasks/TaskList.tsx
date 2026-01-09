'use client';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { format } from 'date-fns';
import { Task } from '@/redux/tasksSlice';
import clsx from 'clsx';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: 'todo' | 'in-progress' | 'done') => void;
}

export function TaskList({
  tasks,
  isLoading,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-24 bg-slate-100 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 text-lg mb-2">No tasks yet</p>
        <p className="text-slate-400">Create your first task to get started</p>
      </div>
    );
  }

  const statusStyles = {
    todo: 'border-l-4 border-l-slate-400',
    'in-progress': 'border-l-4 border-l-yellow-400',
    done: 'border-l-4 border-l-green-400',
  };

  const statusBadges = {
    todo: { variant: 'slate' as const, label: 'To Do' },
    'in-progress': { variant: 'yellow' as const, label: 'In Progress' },
    done: { variant: 'green' as const, label: 'Done' },
  };

  const priorityBadges = {
    low: { variant: 'blue' as const, label: 'Low' },
    medium: { variant: 'slate' as const, label: 'Medium' },
    high: { variant: 'red' as const, label: 'High' },
  };

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task._id}
          className={clsx(
            'bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow',
            statusStyles[task.status]
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-medium text-slate-900 flex-grow">{task.title}</h3>
                <select
                  value={task.status}
                  onChange={(e) =>
                    onStatusChange(task._id, e.target.value as any)
                  }
                  className="text-sm border border-slate-300 rounded px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>

              {task.description && (
                <p className="text-sm text-slate-600 mb-3">{task.description}</p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Badge
                  variant={statusBadges[task.status].variant}
                  label={statusBadges[task.status].label}
                  size="sm"
                />
                <Badge
                  variant={priorityBadges[task.priority].variant}
                  label={priorityBadges[task.priority].label}
                  size="sm"
                />
                {task.dueDate && (
                  <span className="text-xs text-slate-500">
                    Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-2 flex-shrink-0">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onEdit(task)}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onDelete(task._id)}
                className="text-red-600 hover:bg-red-100"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
