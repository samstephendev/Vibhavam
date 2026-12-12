import { Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import Button from '../../../components/Button';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import { useCategories, useProducts } from '../../../lib/mock/useMockData';

const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function AdminCategories() {
  const [categories, setCategories] = useCategories();
  const [products] = useProducts();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function add(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (n.length < 2) return setError('Enter a category name.');
    if (categories.some((c) => c.slug === slugify(n))) return setError('That category already exists.');
    setCategories((all) => [...all, { id: Math.max(0, ...all.map((c) => c.id)) + 1, name: n, slug: slugify(n) }]);
    setName('');
    setError('');
  }

  const count = (id: number) => products.filter((p) => p.category_id === id).length;
  const rename = (id: number, n: string) => setCategories((all) => all.map((c) => (c.id === id ? { ...c, name: n } : c)));

  return (
    <>
      <PageHeader title="Categories" subtitle="Shop categories shown in the storefront menu and filters." />
      <form onSubmit={add} className="card mb-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-start">
        <div className="flex-1">
          <input className={`input ${error ? 'border-primary' : ''}`} placeholder="New category name" value={name} onChange={(e) => setName(e.target.value)} aria-label="New category name" />
          {error && <p className="mt-1 text-xs text-primary">{error}</p>}
        </div>
        <Button type="submit"><Plus className="h-4 w-4" /> Add category</Button>
      </form>
      <DataTable
        rows={categories}
        rowKey={(c) => c.id}
        columns={[
          { header: 'Name', cell: (c) => <input className="input h-9 max-w-xs" value={c.name} onChange={(e) => rename(c.id, e.target.value)} aria-label={`Rename ${c.name}`} /> },
          { header: 'Slug', cell: (c) => <span className="font-mono text-xs text-ink-muted">{c.slug}</span> },
          { header: 'Products', cell: (c) => count(c.id), className: 'text-right' },
          {
            header: 'Delete',
            className: 'text-right',
            cell: (c) => (
              <button
                type="button"
                disabled={count(c.id) > 0}
                onClick={() => setCategories((all) => all.filter((x) => x.id !== c.id))}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
                aria-label={`Delete ${c.name}`}
                title={count(c.id) > 0 ? 'Move its products first' : 'Delete'}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            ),
          },
        ]}
      />
    </>
  );
}
