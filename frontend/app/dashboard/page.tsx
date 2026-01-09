'use client';

import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { isAuthenticated } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { CreateTaskForm } from '@/components/forms/CreateTaskForm';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, getMe, clearError: clearAuthError, error: authError } = useAuth();
  const {
    items,
    loading,
    error,
    pagination,
    filters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    applyFilters,
    changePage,
    clearError,
  } = useTasks();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [initialized, setInitialized] = useState(false);

  // Check authentication and fetch user on mount
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    if (initialized) return;

    if (!user) {
      getMe().catch(() => {});
    }

    // Fetch initial tasks
    fetchTasks(1, {});
    setInitialized(true);
  }, [user, initialized]);

  const handleApplyFilters = () => {
    const newFilters: any = {};
    if (statusFilter) newFilters.status = statusFilter;
    if (priorityFilter) newFilters.priority = priorityFilter;
    if (searchInput) newFilters.search = searchInput;

    applyFilters(newFilters);
    fetchTasks(1, newFilters);
  };

  const handleCreateTask = async (data: any) => {
    try {
      await createTask(data);
      setShowCreateForm(false);
      // Refetch tasks
      fetchTasks(pagination.page, filters);
    } catch (err) {
      // Error is shown in form
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateTask(id, { status });
    } catch (err) {
      // Error handled
    }
  };

  const handleDeleteTask = async () => {
    if (!deleteTaskId) return;
    try {
      await deleteTask(deleteTaskId);
      setDeleteTaskId(null);
    } catch (err) {
      // Error handled
    }
  };

  const handlePageChange = (newPage: number) => {
    changePage(newPage);
    fetchTasks(newPage, filters);
  };

  if (!isAuthenticated) {
    return <LoadingSpinner />;
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">
            Dashboard
          </h1>
          <p className="text-slate-600">
            {user ? `Welcome, ${user.name}` : 'Manage your tasks efficiently'}
          </p>
        </div>

        {/* Error Messages */}
        {(error || authError) && (
          <div className="mb-6">
            <Alert
              type="error"
              message={error || authError || 'An error occurred'}
              onDismiss={() => {
                clearError();
                clearAuthError();
              }}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <div className="space-y-4">
                <h2 className="font-semibold text-slate-900">Filters</h2>
                <TaskFilters
                  search={searchInput}
                  status={statusFilter}
                  priority={priorityFilter}
                  onSearchChange={setSearchInput}
                  onStatusChange={setStatusFilter}
                  onPriorityChange={setPriorityFilter}
                  onApplyFilters={handleApplyFilters}
                />
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => setShowCreateForm(!showCreateForm)}
                >
                  {showCreateForm ? 'Cancel' : 'New Task'}
                </Button>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Create Task Form */}
            {showCreateForm && (
              <Card>
                <h2 className="font-semibold text-slate-900 mb-4">Create New Task</h2>
                <CreateTaskForm
                  onSubmit={handleCreateTask}
                  isLoading={loading}
                  onCancel={() => setShowCreateForm(false)}
                />
              </Card>
            )}

            {/* Tasks List */}
            <Card>
              <h2 className="font-semibold text-slate-900 mb-4">
                Tasks ({pagination.total})
              </h2>
              <TaskList
                tasks={items}
                isLoading={loading}
                onEdit={(task) => {
                  // Could open edit modal
                }}
                onDelete={(id) => setDeleteTaskId(id)}
                onStatusChange={handleStatusChange}
              />
            </Card>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2">
                {pagination.page > 1 && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handlePageChange(pagination.page - 1)}
                  >
                    Previous
                  </Button>
                )}
                <span className="text-sm text-slate-600">
                  Page {pagination.page} of {pagination.pages}
                </span>
                {pagination.page < pagination.pages && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handlePageChange(pagination.page + 1)}
                  >
                    Next
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteTaskId}
        title="Delete Task"
        onClose={() => setDeleteTaskId(null)}
        onConfirm={handleDeleteTask}
        confirmText="Delete"
        isLoading={loading}
      >
        Are you sure you want to delete this task? This action cannot be undone.
      </ConfirmModal>
    </AuthLayout>
  );
}
