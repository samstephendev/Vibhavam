import { Star } from 'lucide-react';

export default function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
      <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
      <span className="font-medium text-ink">{value.toFixed(1)}</span>
      {count !== undefined && <span>({count})</span>}
    </span>
  );
}
