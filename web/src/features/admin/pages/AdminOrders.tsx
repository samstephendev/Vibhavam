import { useState } from 'react';
import DataTable from '../../../components/dashboard/DataTable';
import FilterChips from '../../../components/dashboard/FilterChips';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatusSelect from '../../../components/dashboard/StatusSelect';
import { orderStatuses } from '../../../lib/bookingStatus';
import { formatDate } from '../../../lib/date';
import { useOrders } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import type { OrderStatus } from '../../../lib/types';
import { useMockLoading } from '../../../lib/useMockLoading';

export default function AdminOrders() {
  const loading = useMockLoading();
  const [orders, setOrders] = useOrders();
  const [status, setStatus] = useState('all');

  function update(id: number, s: OrderStatus) {
    // Admin changes the whole order; every item follows.
    setOrders((all) => all.map((o) => (o.id === id ? { ...o, status: s, items: o.items.map((it) => ({ ...it, status: s })) } : o)));
  }

  const rows = orders.filter((o) => status === 'all' || o.status === status);

  return (
    <>
      <PageHeader title="Orders" subtitle="Every shop order across all vendors." />
      <div className="mb-4"><FilterChips options={orderStatuses} value={status} onChange={setStatus} /></div>
      <DataTable
        loading={loading}
        rows={rows}
        rowKey={(o) => o.id}
        empty="No orders with this status."
        columns={[
          { header: 'Order', cell: (o) => <span className="font-mono text-xs">#{o.order_number}</span> },
          { header: 'Date', cell: (o) => formatDate(o.created_at) },
          { header: 'Customer', cell: (o) => <div><p className="font-medium">{o.customer_name}</p><p className="text-xs text-ink-muted">{o.city}</p></div> },
          { header: 'Items', cell: (o) => o.items.reduce((s, it) => s + it.quantity, 0), className: 'text-right' },
          { header: 'Total', cell: (o) => formatMoney(o.total), className: 'text-right' },
          { header: 'Status', cell: (o) => <StatusSelect name={`Status of ${o.order_number}`} value={o.status} options={orderStatuses} onChange={(s) => update(o.id, s)} /> },
        ]}
      />
    </>
  );
}
