'use client';

import { useAuth } from '@/hooks/useAuth';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const { register, loading, error, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleRegister = async (data: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    try {
      await register(data);
      router.push('/dashboard');
    } catch (err) {
      // Error is handled by the hook
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-lg border border-slate-200 p-8">
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">
            Create account
          </h1>
          <p className="text-slate-600 mb-8">Get started with PrimeTrade today</p>

          <RegisterForm
            onSubmit={handleRegister}
            isLoading={loading}
            error={error || undefined}
          />

          <div className="mt-6 text-center">
            <span className="text-slate-600 text-sm">Already have an account? </span>
            <Link
              href="/login"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
