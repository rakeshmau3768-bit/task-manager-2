import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';
import AuthShell from '../components/AuthShell';
import { api } from '../api/client';
import { useAuthStore } from '../store/authStore';

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: ''
    }
  });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const response = await api.post('/auth/register', { ...values, role: 'developer' });
      login(response.data);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const responseErrors = error?.response?.data?.errors;
      if (Array.isArray(responseErrors)) {
        setServerError(responseErrors.map((entry) => entry.message).join(', '));
        return;
      }
      setServerError(error?.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <AuthShell title="Create account" subtitle="Get started">
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cf-text-muted">
            <User className="inline h-3.5 w-3.5 mr-1.5" />
            Full Name
          </label>
          <input
            placeholder="Alex Morgan"
            className="w-full rounded border border-cf-border bg-cf-surface-light px-3 py-2.5 text-xs text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-cf-primary focus:ring-1 focus:ring-cf-primary"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3 w-3" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cf-text-muted">
            <Mail className="inline h-3.5 w-3.5 mr-1.5" />
            Email
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full rounded border border-cf-border bg-cf-surface-light px-3 py-2.5 text-xs text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-cf-primary focus:ring-1 focus:ring-cf-primary"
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
            className="w-full rounded border border-cf-border bg-cf-surface-light px-3 py-2.5 text-xs text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-cf-primary focus:ring-1 focus:ring-cf-primary"
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Min 6 characters' }
            })}
          />
          {errors.password && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
              <AlertCircle className="h-3 w-3" />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Server Error */}
        {serverError && (
          <div className="flex items-start gap-2.5 rounded border border-red-900/50 bg-red-900/10 px-3 py-2.5 text-xs text-red-300">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            {serverError}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded bg-cf-primary px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-cf-black transition hover:bg-opacity-90 disabled:opacity-70"
        >
          {isSubmitting ? 'Creating...' : 'Create account'}
        </button>
      </form>

      <div className="mt-6 border-t border-cf-border pt-6">
        <p className="text-xs text-cf-text-muted">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-cf-primary hover:underline">
            Sign in →
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
