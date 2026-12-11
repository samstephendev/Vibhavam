import { Minus, Plus } from 'lucide-react';

interface Props {
  value: number;
  max: number;
  onChange: (value: number) => void;
}

export default function QuantityStepper({ value, max, onChange }: Props) {
  const btn = 'flex h-9 w-9 items-center justify-center text-ink hover:bg-background disabled:text-ink-muted/40';
  return (
    <div className="inline-flex items-center rounded-control border border-line bg-surface">
      <button type="button" className={`${btn} rounded-l-control`} aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)} disabled={value <= 1}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-medium">{value}</span>
      <button type="button" className={`${btn} rounded-r-control`} aria-label="Increase quantity"
        onClick={() => onChange(value + 1)} disabled={value >= max}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
