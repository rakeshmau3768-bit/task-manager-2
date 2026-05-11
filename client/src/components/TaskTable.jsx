import { ArrowUpDown, Trash2 } from 'lucide-react';
import SelectField from './SelectField';
import { formatDisplayDate } from '../utils/dateFormat';
import { getPriorityBadgeClass, getPriorityBorderClass } from '../utils/priorityStyles';

function SortableHeader({ label, columnKey, sortConfig, onSortChange }) {
  const isActive = sortConfig?.key === columnKey;

  return (
    <button
      type="button"
      onClick={() => onSortChange?.(columnKey)}
      className="flex w-full items-center justify-between gap-2 text-left font-bold text-slate-700 transition hover:text-cf-primary"
    >
      <span>{label}</span>
      <ArrowUpDown className={`h-4 w-4 shrink-0 ${isActive ? 'text-cf-primary' : 'text-slate-400'}`} />
    </button>
  );
}

export default function TaskTable({
  tasks,
  onStatusChange,
  onPriorityChange,
  onAssigneeChange,
  onDelete,
  canDelete,
  users = [],
  canManageAssignee = false,
  canManagePriority = false,
  sortConfig,
  onSortChange
}) {
  return (
    <div className="overflow-visible rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-4 font-bold text-slate-700">Task</th>
            <th className="px-6 py-4 font-bold text-slate-700">Project</th>
            <th className="px-6 py-4 font-bold text-slate-700">Assignee</th>
            <th className="px-6 py-4 font-bold text-slate-700">
              <SortableHeader label="Priority" columnKey="priority" sortConfig={sortConfig} onSortChange={onSortChange} />
            </th>
            <th className="px-6 py-4 font-bold text-slate-700">
              <SortableHeader label="Due" columnKey="dueDate" sortConfig={sortConfig} onSortChange={onSortChange} />
            </th>
            <th className="px-6 py-4 font-bold text-slate-700">
              <SortableHeader label="Status" columnKey="status" sortConfig={sortConfig} onSortChange={onSortChange} />
            </th>
            <th className="px-6 py-4 font-bold text-slate-700">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {tasks.map((task) => (
            <tr key={task.id} className="align-top text-slate-900 hover:bg-slate-50 transition-colors">
              <td className={`border-l-4 px-6 py-4 ${getPriorityBorderClass(task.priority)}`}>
                <div className="font-semibold text-slate-900">{task.title}</div>
                <div className="mt-1 max-w-lg text-xs leading-5 text-slate-500">{task.description || 'No description'}</div>
              </td>
              <td className="px-6 py-4 text-slate-700">{task.project?.name || 'Project'}</td>
              <td className="px-6 py-4 text-slate-700">
                {canManageAssignee ? (
                  <SelectField
                    wrapperClassName="inline-block"
                    className="min-w-[14rem] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                    value={task.assignedTo || ''}
                    onChange={(event) => onAssigneeChange?.(task, event.target.value || null)}
                  >
                    <option value="">Select assignee</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </SelectField>
                ) : (
                  <span>{task.assignee?.name || 'No user assigned'}</span>
                )}
              </td>
              <td className="px-6 py-4">
                {canManagePriority ? (
                  <SelectField
                    wrapperClassName="inline-block"
                    className="min-w-[10rem] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                    value={task.priority}
                    onChange={(event) => onPriorityChange?.(task, event.target.value)}
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </SelectField>
                ) : (
                  <span className={`inline-flex rounded-full border-2 px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${getPriorityBadgeClass(task.priority)}`}>
                    {task.priority}
                  </span>
                )}
              </td>
              <td className="px-6 py-4 text-slate-700">{formatDisplayDate(task.dueDate)}</td>
              <td className="px-5 py-4">
                <SelectField
                  wrapperClassName="inline-block"
                  className="min-w-[11rem] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                  value={task.status}
                  onChange={(event) => onStatusChange(task, event.target.value)}
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </SelectField>
              </td>
              <td className="px-5 py-4">
                {canDelete ? (
                  <button
                    type="button"
                    onClick={() => onDelete(task)}
                    className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                ) : (
                  <span className="text-xs font-medium text-slate-500">Restricted</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
