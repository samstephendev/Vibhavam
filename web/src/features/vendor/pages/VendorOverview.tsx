import { AlertTriangle, IndianRupee, Package, ShoppingCart } from 'lucide-react';
import Button from '../../../components/Button';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatCard from '../../../components/dashboard/StatCard';
import StatusBadge from '../../../components/dashboard/StatusBadge';
import { formatDate } from '../../../lib/date';
import { formatMoney } from '../../../lib/money';
import { useMockLoading } from '../../../lib/useMockLoading';
import { isEarned, useVendorData } from '../useVendorData';

export default function VendorOverview() {
  const loading = useMockLoading();
  const { products, lines } = useVendorData();

  const toShip = lines.filter((l) => ['paid', 'packed'].includes(l.status));
  const earned = lines.filter(isEarned).reduce((s, l) => s + l.vendor_earning, 0);
  const lowStock = products.filter((p) => p.stock <= 5);

  return (
    <>
      <PageHeader title="Overview" subtitle="Your products and orders today." actions={<Button to="/vendor/products/new">Add product</Button>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Items to ship" value={String(toShip.length)} hint="Paid or packed" icon={ShoppingCart} loading={loading} />
        <StatCard label="Earnings" value={formatMoney(earned)} hint="Paid orders, after fees" icon={IndianRupee} loading={loading} />
        <StatCard label="Products" value={String(products.length)} icon={Package} loading={loading} />
        <StatCard label="Low or no stock" value={String(lowStock.length)} hint="5 or fewer left" icon={AlertTriangle} loading={loading} />
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Ready to pack and ship</h2>
      <DataTable
        loading={loading}
        rows={toShip}
        rowKey={(l) => l.id}
        empty="Nothing waiting. Nice work."
        columns={[
          { header: 'Order', cell: (l) => <span className="font-mono text-xs">#{l.order_number}</span> },
          { header: 'Date', cell: (l) => formatDate(l.created_at) },
          { header: 'Item', cell: (l) => <span className="font-medium">{l.name}</span> },
          { header: 'Qty', cell: (l) => l.quantity, className: 'text-right' },
          { header: 'Status', cell: (l) => <StatusBadge status={l.status} /> },
        ]}
      />
    </>
  );
}
