import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import AuthShell from '../components/AuthShell';
import { api } from '../api/client';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const response = await api.post('/auth/login', values);
      login(response.data);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const responseErrors = error?.response?.data?.errors;
      if (Array.isArray(responseErrors)) {
        setServerError(responseErrors.map((entry) => entry.message).join(', '));
        return;
      }
      setServerError(error?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <AuthShell title="Sign in" subtitle="Welcome back">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Email */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cf-text-muted">
            <Mail className="inline h-3.5 w-3.5 mr-1.5" />
            Email
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full rounded-lg border border-cf-border bg-cf-surface-light px-4 py-3 text-sm text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3 w-3" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cf-text-muted">
            <Lock className="inline h-3.5 w-3.5 mr-1.5" />
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-cf-border bg-cf-surface-light px-4 py-3 text-sm text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3 w-3" />
              {errors.password.message}
            </p>
          )}
        </div>

        {serverError && (
          <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            {serverError}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-blue-500 px-4 py-3 text-sm font-bold uppercase tracking-wider text-cf-black transition hover:bg-opacity-90 disabled:opacity-70 shadow-md"
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <div className="mt-6 border-t border-cf-border pt-6">
        <p className="text-xs text-cf-text-muted">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-cf-primary hover:underline">
            Create one →
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
