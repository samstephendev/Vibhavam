import type { LucideIcon } from 'lucide-react';
import Skeleton from '../Skeleton';

export default function StatCard({ label, value, hint, icon: Icon, loading }: { label: string; value: string; hint?: string; icon: LucideIcon; loading?: boolean }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-ink-muted">{label}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent-text">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      {loading ? <Skeleton className="mt-3 h-8 w-24" /> : <p className="mt-2 text-2xl font-bold tabular-nums">{value}</p>}
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
