import { label } from '../../lib/bookingStatus';

/** Compact status dropdown for table rows. */
export default function StatusSelect<S extends string>({ value, options, onChange, name }: { value: S; options: S[]; onChange: (v: S) => void; name: string }) {
  return (
    <select
      aria-label={name}
      value={value}
      onChange={(e) => onChange(e.target.value as S)}
      onClick={(e) => e.stopPropagation()}
      className="h-9 rounded-control border border-line bg-surface px-2 text-sm outline-none focus:border-ink"
    >
      {options.map((o) => <option key={o} value={o}>{label(o)}</option>)}
    </select>
  );
}
