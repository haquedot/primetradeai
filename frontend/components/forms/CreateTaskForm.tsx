'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

const createTaskSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  dueDate: z.string().optional(),
});

type CreateTaskFormData = z.infer<typeof createTaskSchema>;

interface CreateTaskFormProps {
  onSubmit: (data: CreateTaskFormData) => Promise<void>;
  isLoading?: boolean;
  error?: string;
  onCancel?: () => void;
}

export function CreateTaskForm({
  onSubmit,
  isLoading = false,
  error,
  onCancel,
}: CreateTaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTaskFormData>({
    resolver: zodResolver(createTaskSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Task Title"
        type="text"
        placeholder="What needs to be done?"
        error={errors.title?.message}
        {...register('title')}
      />
      <div>
        <label className="text-sm font-medium text-slate-900 block mb-1.5">
          Description
        </label>
        <textarea
          placeholder="Add more details (optional)"
          className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-500 transition-all"
          rows={4}
          {...register('description')}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-900 block mb-1.5">
          Priority
        </label>
        <select
          className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          {...register('priority')}
        >
          <option value="">Select priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <Input
        label="Due Date"
        type="date"
        {...register('dueDate')}
      />
      {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
      <div className="flex gap-3 justify-end">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" isLoading={isLoading}>
          Create Task
        </Button>
      </div>
    </form>
  );
}
