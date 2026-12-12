import { label } from '../../lib/bookingStatus';

// One colour per status, shared by orders and bookings.
const tones: Record<string, string> = {
  new: 'bg-primary-soft text-primary dark:text-red-300',
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  contacted: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  paid: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  quoted: 'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300',
  packed: 'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300',
  shipped: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300',
  confirmed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  delivered: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  cancelled: 'bg-secondary-soft text-ink-muted',
  refunded: 'bg-secondary-soft text-ink-muted',
  inactive: 'bg-secondary-soft text-ink-muted',
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[status] ?? 'bg-secondary-soft text-ink'}`}>
      {label(status)}
    </span>
  );
}
