import { categories } from '../data/categories';

export interface Filters {
  category: string;
  min: string; // rupees, as typed
  max: string;
  inStock: boolean;
}

interface Props {
  filters: Filters;
  onChange: (next: Partial<Filters>) => void;
  onReset: () => void;
}

export default function FilterPanel({ filters, onChange, onReset }: Props) {
  const input =
    'h-10 w-full rounded-control border border-line bg-surface px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <div className="space-y-7">
      <div>
        <p className="mb-3 text-sm font-semibold">Category</p>
        <div className="space-y-1">
          {[{ slug: '', name: 'All categories' }, ...categories].map((c) => (
            <button
              key={c.slug || 'all'}
              onClick={() => onChange({ category: c.slug })}
              className={`block w-full rounded-control px-3 py-2 text-left text-sm transition ${
                filters.category === c.slug ? 'bg-primary-soft font-medium text-primary' : 'text-ink-muted hover:bg-background hover:text-ink'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold">Price (₹)</p>
        <div className="flex items-center gap-2">
          <input className={input} inputMode="numeric" placeholder="Min" aria-label="Minimum price"
            value={filters.min} onChange={(e) => onChange({ min: e.target.value.replace(/\D/g, '') })} />
          <span className="text-ink-muted">–</span>
          <input className={input} inputMode="numeric" placeholder="Max" aria-label="Maximum price"
            value={filters.max} onChange={(e) => onChange({ max: e.target.value.replace(/\D/g, '') })} />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" className="h-4 w-4 rounded accent-primary"
          checked={filters.inStock} onChange={(e) => onChange({ inStock: e.target.checked })} />
        In stock only
      </label>

      <button onClick={onReset} className="text-sm font-medium text-primary hover:underline">
        Clear all filters
      </button>
    </div>
  );
}
