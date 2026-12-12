import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import ProductImage from '../../../components/ProductImage';
import { useCategories } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import { useMockLoading } from '../../../lib/useMockLoading';
import { useVendorData } from '../useVendorData';

export default function VendorProducts() {
  const loading = useMockLoading();
  const { products, setProducts, vendorId } = useVendorData();
  const [categories] = useCategories();
  const [q, setQ] = useState('');
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const term = q.trim().toLowerCase();
  const rows = products.filter((p) => !term || p.name.toLowerCase().includes(term));

  function remove(id: number) {
    setProducts((all) => all.filter((p) => !(p.id === id && p.vendor_id === vendorId)));
    setConfirmId(null);
  }

  return (
    <>
      <PageHeader title="Products" subtitle={`${products.length} products in your shop.`} actions={<Button to="/vendor/products/new"><Plus className="h-4 w-4" /> Add product</Button>} />
      <label className="relative mb-4 block max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input className="input pl-9" placeholder="Search your products" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search your products" />
      </label>
      <DataTable
        loading={loading}
        rows={rows}
        rowKey={(p) => p.id}
        empty="No products yet. Add your first one."
        columns={[
          { header: 'Product', cell: (p) => <div className="flex items-center gap-3"><ProductImage categoryId={p.category_id} className="hidden w-10 shrink-0 rounded-lg md:flex" /><span className="font-medium">{p.name}</span></div> },
          { header: 'Category', cell: (p) => categories.find((c) => c.id === p.category_id)?.name ?? '-' },
          { header: 'Price', cell: (p) => formatMoney(p.price), className: 'text-right' },
          { header: 'Stock', cell: (p) => <span className={p.stock <= 5 ? 'font-semibold text-primary' : ''}>{p.stock === 0 ? 'Sold out' : p.stock}</span>, className: 'text-right' },
          {
            header: 'Actions',
            className: 'text-right',
            cell: (p) =>
              confirmId === p.id ? (
                <span className="inline-flex items-center gap-2 text-sm">
                  Delete?
                  <button type="button" className="font-semibold text-primary" onClick={() => remove(p.id)}>Yes</button>
                  <button type="button" className="text-ink-muted" onClick={() => setConfirmId(null)}>No</button>
                </span>
              ) : (
                <span className="inline-flex gap-1">
                  <Link to={`/vendor/products/${p.id}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-secondary-soft hover:text-ink" aria-label={`Edit ${p.name}`}><Pencil className="h-4 w-4" /></Link>
                  <button type="button" onClick={() => setConfirmId(p.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-primary-soft hover:text-primary" aria-label={`Delete ${p.name}`}><Trash2 className="h-4 w-4" /></button>
                </span>
              ),
          },
        ]}
      />
    </>
  );
}
