import { Search } from 'lucide-react';
import { useState } from 'react';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import ProductImage from '../../../components/ProductImage';
import { useCategories, useProducts, useVendors } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import { useMockLoading } from '../../../lib/useMockLoading';

export default function AdminProducts() {
  const loading = useMockLoading();
  const [products, setProducts] = useProducts();
  const [categories] = useCategories();
  const [vendors] = useVendors();
  const [q, setQ] = useState('');

  const term = q.trim().toLowerCase();
  const rows = products.filter((p) => !term || p.name.toLowerCase().includes(term));
  const toggleFeatured = (id: number) => setProducts((all) => all.map((p) => (p.id === id ? { ...p, is_featured: !p.is_featured } : p)));

  return (
    <>
      <PageHeader title="Products" subtitle="All products from every vendor. Vendors edit details from their own dashboard." />
      <label className="relative mb-4 block max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input className="input pl-9" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
      </label>
      <DataTable
        loading={loading}
        rows={rows}
        rowKey={(p) => p.id}
        empty="No products found."
        columns={[
          { header: 'Product', cell: (p) => <div className="flex items-center gap-3"><ProductImage categoryId={p.category_id} className="hidden w-10 shrink-0 rounded-lg md:flex" /><span className="font-medium">{p.name}</span></div> },
          { header: 'Category', cell: (p) => categories.find((c) => c.id === p.category_id)?.name ?? '-' },
          { header: 'Vendor', cell: (p) => vendors.find((v) => v.id === p.vendor_id)?.name ?? '-' },
          { header: 'Price', cell: (p) => formatMoney(p.price), className: 'text-right' },
          { header: 'Stock', cell: (p) => <span className={p.stock === 0 ? 'font-semibold text-primary' : ''}>{p.stock}</span>, className: 'text-right' },
          {
            header: 'Featured',
            cell: (p) => (
              <input type="checkbox" checked={p.is_featured} onChange={() => toggleFeatured(p.id)} aria-label={`Feature ${p.name} on home page`} className="h-4 w-4 accent-primary" />
            ),
            className: 'text-center',
          },
        ]}
      />
    </>
  );
}
