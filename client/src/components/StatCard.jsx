import { TrendingUp, ListTodo, Loader, CheckCircle } from 'lucide-react';

const icons = {
  list: ListTodo,
  circle: ListTodo,
  spinner: Loader,
  check: CheckCircle,
  trending: TrendingUp
};

const colorStyles = {
  'blue-500': {
    bg: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/30',
    iconBg: 'bg-blue-500/20',
    text: 'text-blue-500'
  },
  'amber-500': {
    bg: 'from-amber-500/20 to-amber-500/5',
    border: 'border-amber-500/30',
    iconBg: 'bg-amber-500/20',
    text: 'text-amber-500'
  },
  'purple-500': {
    bg: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/30',
    iconBg: 'bg-purple-500/20',
    text: 'text-purple-500'
  },
  'green-500': {
    bg: 'from-green-500/20 to-green-500/5',
    border: 'border-green-500/30',
    iconBg: 'bg-green-500/20',
    text: 'text-green-500'
  },
  'cf-primary': {
    bg: 'from-blue-600/20 to-blue-600/5',
    border: 'border-blue-600/30',
    iconBg: 'bg-blue-600/20',
    text: 'text-blue-600'
  }
};

export default function StatCard({ label, value = 0, icon = 'list', color = 'cf-primary' }) {
  const Icon = icons[icon];
  const styles = colorStyles[color] || colorStyles['cf-primary'];

  return (
    <div className={`rounded-lg bg-gradient-to-br ${styles.bg} border ${styles.border} p-6 shadow-lg hover:shadow-xl transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-cf-text-muted uppercase tracking-wide">
            {label}
          </p>
          <p className="mt-2 text-4xl font-bold text-cf-text">
            {value.toLocaleString()}
          </p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${styles.iconBg} shadow-md`}>
          {Icon && <Icon className={`h-6 w-6 ${styles.text}`} />}
        </div>
      </div>
    </div>
  );
}
