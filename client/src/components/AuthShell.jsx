import { Zap } from 'lucide-react';

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 md:px-8 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cf-primary shadow-md">
              <Zap className="h-6 w-6 text-white" strokeWidth={3} />
            </div>
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
            {subtitle}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {title}
          </h1>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
          {children}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Collaborative task management for teams
        </p>
      </div>
    </div>
  );
}
