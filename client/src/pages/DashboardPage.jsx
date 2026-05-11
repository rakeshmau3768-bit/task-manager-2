import { useEffect, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import StatCard from '../components/StatCard';
import Loading from '../components/Loading';
import { api } from '../api/client';
import { formatDisplayDate } from '../utils/dateFormat';
import { getPriorityBadgeClass } from '../utils/priorityStyles';

function TaskList({ tasks }) {
  if (!tasks.length) {
    return <p className="text-sm text-slate-500">No overdue tasks.</p>;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center justify-between gap-4 rounded-3xl bg-white p-4 border-l-4 border-red-500 shadow-sm transition hover:shadow-md">
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-slate-900 truncate">{task.title}</h4>
            <p className="mt-1 text-xs text-slate-500">{task.project?.name || 'Project'}</p>
          </div>
          <span className="flex-shrink-0 rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-600 uppercase tracking-wide">
            OVERDUE
          </span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [overdueTasks, setOverdueTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadDashboard = async ({ silent = false } = {}) => {
    if (silent) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const [dashboardResponse, overdueResponse] = await Promise.all([
        api.get('/dashboard'),
        api.get('/tasks/overdue')
      ]);

      setSummary(dashboardResponse.data.summary);
      setRecentActivity(dashboardResponse.data.recentActivity || []);
      setOverdueTasks(overdueResponse.data.tasks || []);
      setError('');
    } catch (requestError) {
      setError(requestError?.response?.data?.message || 'Unable to load dashboard');
    } finally {
      if (silent) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleRefresh = () => {
    loadDashboard({ silent: true });
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-3xl border border-red-200 bg-red-50 p-4 text-red-700">
        <AlertCircle className="h-5 w-5 flex-shrink-0" />
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-sm text-slate-500">Real-time overview of your task activity.</p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-cf-primary hover:text-cf-primary disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing' : 'Refresh'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Tasks" value={summary.totalTasks} icon="list" color="blue-500" />
        <StatCard label="To Do" value={summary.todo} icon="circle" color="amber-500" />
        <StatCard label="In Progress" value={summary.inProgress} icon="spinner" color="purple-500" />
        <StatCard label="Done" value={summary.done} icon="check" color="green-500" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Overdue Tasks</h2>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-600">
              {summary.overdueTasksCount}
            </span>
          </div>
          <TaskList tasks={overdueTasks} />
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Recent Activity</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3 text-left font-semibold text-slate-500">Task</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-500">Priority</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-500">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {recentActivity.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-4 text-slate-900 font-medium">{task.title}</td>
                    <td className="px-4 py-4 text-center">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase ${getPriorityBadgeClass(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right text-slate-500">{formatDisplayDate(task.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
