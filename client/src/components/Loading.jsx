import './Loading.css';

export default function Loading() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <div className="mb-4">
          <div className="inline-flex h-8 w-8 animate-spin rounded-full border-2 border-cf-border border-t-cf-primary" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-cf-text-muted">
          Loading<span className="loading-dots"></span>
        </p>
      </div>
    </div>
  );
}
