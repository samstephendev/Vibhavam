import { useState } from 'react';
import DataTable from '../../../components/dashboard/DataTable';
import FilterChips from '../../../components/dashboard/FilterChips';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatusSelect from '../../../components/dashboard/StatusSelect';
import { orderStatuses } from '../../../lib/bookingStatus';
import { formatDate } from '../../../lib/date';
import { formatMoney } from '../../../lib/money';
import type { OrderStatus } from '../../../lib/types';
import { useMockLoading } from '../../../lib/useMockLoading';
import { useVendorData } from '../useVendorData';

// Vendors move their own items through fulfilment. Payment states stay with the system and admin.
const vendorSteps: OrderStatus[] = ['packed', 'shipped', 'delivered'];

export default function VendorOrders() {
  const loading = useMockLoading();
  const { lines, setOrders, vendorId } = useVendorData();
  const [status, setStatus] = useState('all');

  function update(itemId: number, s: OrderStatus) {
    setOrders((all) => all.map((o) => ({ ...o, items: o.items.map((it) => (it.id === itemId && it.vendor_id === vendorId ? { ...it, status: s } : it)) })));
  }

  const rows = lines.filter((l) => status === 'all' || l.status === status);

  return (
    <>
      <PageHeader title="Orders" subtitle="Items from your shop. Update each one as you pack and ship it." />
      <div className="mb-4"><FilterChips options={orderStatuses} value={status} onChange={setStatus} /></div>
      <DataTable
        loading={loading}
        rows={rows}
        rowKey={(l) => l.id}
        empty="No order items with this status."
        columns={[
          { header: 'Order', cell: (l) => <div><p className="font-mono text-xs">#{l.order_number}</p><p className="text-xs text-ink-muted">{formatDate(l.created_at)}</p></div> },
          { header: 'Customer', cell: (l) => <div><p>{l.customer_name}</p><p className="text-xs text-ink-muted">{l.city}</p></div> },
          { header: 'Item', cell: (l) => <span className="font-medium">{l.name}</span> },
          { header: 'Qty', cell: (l) => l.quantity, className: 'text-right' },
          { header: 'Amount', cell: (l) => formatMoney(l.price * l.quantity), className: 'text-right' },
          {
            header: 'Status',
            cell: (l) => {
              const editable = ['paid', 'packed', 'shipped'].includes(l.status);
              const options = editable ? ([l.status, ...vendorSteps.filter((s) => s !== l.status)] as OrderStatus[]) : [l.status];
              return <StatusSelect name={`Status of ${l.name}`} value={l.status} options={options} onChange={(s) => update(l.id, s)} />;
            },
          },
        ]}
      />
    </>
  );
}
