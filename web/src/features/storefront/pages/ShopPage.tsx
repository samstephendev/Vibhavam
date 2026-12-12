import { SearchX } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import { useMockLoading } from '../../../lib/useMockLoading';
import { ProductGrid } from '../components/ProductCard';
import { categories, categoryBySlug } from '../data/categories';
import { products } from '../data/products';

const sorts = {
  popular: 'Popular',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
} as const;
type SortKey = keyof typeof sorts;

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const loading = useMockLoading();

  const q = (params.get('q') ?? '').trim().toLowerCase();
  const category = categoryBySlug(params.get('category') ?? '');
  const sortParam = params.get('sort') ?? '';
  const sort: SortKey = sortParam in sorts ? (sortParam as SortKey) : 'popular';
  const inStock = params.get('stock') === '1';

  function update(key: string, value: string | null) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  let list = products.filter(
    (p) =>
      (!category || p.category_id === category.id) &&
      (!inStock || p.stock > 0) &&
      (!q || p.name.toLowerCase().includes(q) || p.short_description.toLowerCase().includes(q)),
  );
  if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'popular') list = [...list].sort((a, b) => Number(b.is_featured) - Number(a.is_featured));

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
      active ? 'border-secondary bg-secondary text-white dark:border-ink dark:bg-ink dark:text-background' : 'border-line bg-surface hover:border-ink'
    }`;

  return (
    <div className="container-page pt-6 sm:pt-8">
      <h1 className="text-2xl font-bold sm:text-3xl">{category?.name ?? 'Shop all'}</h1>
      {q && <p className="mt-1 text-sm text-ink-muted">Results for “{params.get('q')}”</p>}

      {/* Category chips scroll sideways on mobile */}
      <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button className={chip(!category)} onClick={() => update('category', null)}>All</button>
        {categories.map((c) => (
          <button key={c.id} className={chip(category?.id === c.id)} onClick={() => update('category', c.slug)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => update('stock', e.target.checked ? '1' : null)}
            className="h-4 w-4 accent-primary"
          />
          In stock only
        </label>
        <div className="flex items-center gap-3">
          <span className="text-sm text-ink-muted">{loading ? '…' : `${list.length} ${list.length === 1 ? 'item' : 'items'}`}</span>
          <select
            value={sort}
            onChange={(e) => update('sort', e.target.value === 'popular' ? null : e.target.value)}
            aria-label="Sort products"
            className="input h-10 w-auto pr-8"
          >
            {Object.entries(sorts).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        {!loading && list.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="Nothing found"
            text="Try another word or clear the filters."
            action={<Button variant="outline" to="/shop">Clear filters</Button>}
          />
        ) : (
          <ProductGrid products={list} loading={loading} />
        )}
      </div>
    </div>
  );
}
