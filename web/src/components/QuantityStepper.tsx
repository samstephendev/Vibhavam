import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  max: number;
  onChange: (n: number) => void;
}

export default function QuantityStepper({ value, max, onChange }: Props) {
  const btn = 'flex h-10 w-10 items-center justify-center text-ink disabled:opacity-30';
  return (
    <div className="inline-flex items-center rounded-control border border-line bg-surface">
      <button className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold" aria-live="polite">{value}</span>
      <button className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
