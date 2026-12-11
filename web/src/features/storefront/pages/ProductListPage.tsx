import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PackageSearch, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import FilterPanel, { type Filters } from '../components/FilterPanel';
import ProductCard, { ProductCardSkeleton, ProductGrid } from '../components/ProductCard';
import EmptyState from '../../../components/EmptyState';
import Button from '../../../components/Button';
import { useFakeLoading } from '../../../lib/useFakeLoading';

const sorts = {
  featured: 'Featured',
  newest: 'Newest',
  price_asc: 'Price: low to high',
  price_desc: 'Price: high to low',
  rating: 'Top rated',
} as const;
type SortKey = keyof typeof sorts;

export default function ProductListPage() {
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const loading = useFakeLoading(400, params.toString());

  const q = params.get('q') ?? '';
  const rawSort = params.get('sort') ?? '';
  const sort: SortKey = Object.hasOwn(sorts, rawSort) ? (rawSort as SortKey) : 'featured';
  const filters: Filters = {
    category: params.get('category') ?? '',
    min: params.get('min') ?? '',
    max: params.get('max') ?? '',
    inStock: params.get('stock') === '1',
  };

  const update = (next: Partial<Filters> & { sort?: string }) => {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) {
      const key = k === 'inStock' ? 'stock' : k;
      if (v === undefined) continue;
      const val = typeof v === 'boolean' ? (v ? '1' : '') : v;
      if (val) p.set(key, val);
      else p.delete(key);
    }
    setParams(p, { replace: true });
  };

  const results = useMemo(() => {
    const cat = categories.find((c) => c.slug === filters.category);
    // Whole rupees only; anything non-numeric in the URL is ignored.
    const rupees = (v: string) => (/^\d+$/.test(v) ? Number(v) * 100 : null);
    const min = rupees(filters.min) ?? 0;
    const max = rupees(filters.max) ?? Infinity;
    const term = q.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (!cat || p.category_id === cat.id) &&
        p.price >= min &&
        p.price <= max &&
        (!filters.inStock || p.stock > 0) &&
        (!term || p.name.toLowerCase().includes(term) || p.short_description.toLowerCase().includes(term)),
    );
    const sorters: Record<SortKey, (a: typeof list[number], b: typeof list[number]) => number> = {
      featured: (a, b) => Number(b.is_featured) - Number(a.is_featured),
      newest: (a, b) => b.created_at.localeCompare(a.created_at),
      price_asc: (a, b) => a.price - b.price,
      price_desc: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };
    return [...list].sort(sorters[sort]);
  }, [q, sort, filters.category, filters.min, filters.max, filters.inStock]);

  const title = q ? `Results for “${q}”` : categories.find((c) => c.slug === filters.category)?.name ?? 'All products';
  const reset = () => setParams(q ? { q } : {}, { replace: true });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-ink-muted">{loading ? 'Loading…' : `${results.length} products`}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="lg:hidden" onClick={() => setDrawer(true)}>
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
          <select
            value={sort}
            onChange={(e) => update({ sort: e.target.value === 'featured' ? '' : e.target.value })}
            aria-label="Sort products"
            className="h-10 rounded-control border border-line bg-surface px-3 text-sm outline-none focus:border-primary"
          >
            {Object.entries(sorts).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <FilterPanel filters={filters} onChange={update} onReset={reset} />
        </aside>

        <div>
          {loading ? (
            <ProductGrid>
              {Array.from({ length: 6 }, (_, i) => <ProductCardSkeleton key={i} />)}
            </ProductGrid>
          ) : results.length === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="No products found"
              text="Try a different search or clear some filters."
              action={<Button variant="secondary" onClick={() => setParams({}, { replace: true })}>Clear search and filters</Button>}
            />
          ) : (
            <ProductGrid>
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </ProductGrid>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-ink/30 lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.div
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-card bg-surface p-5 lg:hidden"
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'tween', duration: 0.25 }}
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-lg font-semibold">Filters</p>
                <button className="rounded-control p-2" aria-label="Close filters" onClick={() => setDrawer(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel filters={filters} onChange={update} onReset={reset} />
              <Button full size="lg" className="mt-6" onClick={() => setDrawer(false)}>
                Show {results.length} products
              </Button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
