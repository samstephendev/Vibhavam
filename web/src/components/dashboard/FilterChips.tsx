import { label } from '../../lib/bookingStatus';

/** Status filter pills used above dashboard tables. */
export default function FilterChips({ options, value, onChange, counts }: { options: string[]; value: string; onChange: (v: string) => void; counts?: Record<string, number> }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {['all', ...options].map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={`h-9 shrink-0 rounded-full border px-3.5 text-sm font-medium transition ${
            value === o ? 'border-secondary bg-secondary text-white dark:border-ink dark:bg-ink dark:text-background' : 'border-line bg-surface hover:border-ink'
          }`}
        >
          {label(o)}
          {counts && counts[o] !== undefined && <span className="ml-1.5 text-xs opacity-70">{counts[o]}</span>}
        </button>
      ))}
    </div>
  );
}
