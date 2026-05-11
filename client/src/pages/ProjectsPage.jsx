import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Plus, AlertCircle, Users } from 'lucide-react';
import { api } from '../api/client';
import Loading from '../components/Loading';
import { useAuthStore } from '../store/authStore';
import { formatMemberCount, getUniqueProjectMembers } from '../utils/projectMembers';

export default function ProjectsPage() {
  const role = useAuthStore((state) => state.role);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState('');
  const [createError, setCreateError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = useForm({
    defaultValues: {
      name: '',
      description: ''
    }
  });

  const loadProjects = async () => {
    try {
      setServerError('');
      setLoading(true);
      const response = await api.get('/projects');
      setProjects(response.data.projects || []);
    } catch (error) {
      setServerError(error?.response?.data?.message || 'Unable to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const onSubmit = async (values) => {
    setCreateError('');
    try {
      await api.post('/projects', values);
      reset();
      await loadProjects();
    } catch (error) {
      const responseErrors = error?.response?.data?.errors;
      if (Array.isArray(responseErrors)) {
        setCreateError(responseErrors.map((entry) => entry.message).join(', '));
        return;
      }

      setCreateError(error?.response?.data?.message || 'Unable to create project');
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-cf-text">Projects</h1>
          <p className="mt-3 text-lg text-cf-text-muted">Manage and organize your team projects.</p>
        </div>
        {role !== 'developer' ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/30 p-6 shadow-lg md:grid-cols-[1fr_1fr_auto]"
          >
            <input
              className="rounded-lg border border-cf-border bg-cf-surface-light px-4 py-3 text-sm text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              placeholder="New project name"
              {...register('name', { required: true })}
            />
            <input
              className="rounded-lg border border-cf-border bg-cf-surface-light px-4 py-3 text-sm text-cf-text placeholder:text-cf-text-muted outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
              placeholder="Short description"
              {...register('description')}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-3 rounded-lg bg-purple-500 px-4 py-3 text-sm font-bold text-cf-black transition hover:bg-opacity-90 disabled:opacity-70 shadow-md"
            >
              <Plus className="h-4 w-4" />
              Create
            </button>
            {createError ? <p className="md:col-span-3 text-sm text-red-300">{createError}</p> : null}
          </form>
        ) : null}
      </div>
      {serverError ? <div className="flex items-center gap-3 rounded border border-red-900/50 bg-red-900/10 p-4 text-red-300"><AlertCircle className="h-5 w-5" />{serverError}</div> : null}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const memberCount = getUniqueProjectMembers(project).length;
          const colors = ['blue-500', 'green-500', 'purple-500', 'pink-500', 'amber-500'];
          const color = colors[index % colors.length];

          return (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className={`group rounded-lg bg-gradient-to-br from-${color}/10 to-${color}/5 border border-${color}/30 p-6 shadow-lg transition-all hover:shadow-xl hover:scale-105`}
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg font-bold text-cf-text">{project.name}</h2>
                <span className={`flex-shrink-0 inline-flex items-center gap-2 rounded-full bg-${color}/20 px-3 py-1 text-sm font-bold text-${color}`}>
                  <Users className="h-4 w-4" />
                  {formatMemberCount(memberCount)}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-cf-text-muted line-clamp-2">
                {project.description || 'No project description provided.'}
              </p>
              <p className={`mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-${color} group-hover:text-opacity-80`}>
                View Project →
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
