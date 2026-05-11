const priorityBadgeStyles = {
  high: 'bg-red-500/20 text-red-500 border border-red-500/50',
  medium: 'bg-amber-500/20 text-amber-500 border border-amber-500/50',
  low: 'bg-green-500/20 text-green-500 border border-green-500/50'
};

const priorityBorderStyles = {
  high: 'border-l-red-500',
  medium: 'border-l-amber-500',
  low: 'border-l-green-500'
};

export function getPriorityBadgeClass(priority) {
  return priorityBadgeStyles[priority] || priorityBadgeStyles.medium;
}

export function getPriorityBorderClass(priority) {
  return priorityBorderStyles[priority] || priorityBorderStyles.medium;
}
