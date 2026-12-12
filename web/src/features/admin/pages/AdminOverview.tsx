import { CalendarHeart, IndianRupee, ShoppingCart, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/Button';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatCard from '../../../components/dashboard/StatCard';
import StatusBadge from '../../../components/dashboard/StatusBadge';
import { formatDate } from '../../../lib/date';
import { serviceById } from '../../../lib/mock/services';
import { useBookings, useOrders, useUsers } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import { useMockLoading } from '../../../lib/useMockLoading';

export default function AdminOverview() {
  const loading = useMockLoading();
  const navigate = useNavigate();
  const [bookings] = useBookings();
  const [orders] = useOrders();
  const [users] = useUsers();

  const revenue = orders.filter((o) => !['pending', 'cancelled', 'refunded'].includes(o.status)).reduce((s, o) => s + o.total, 0);
  const newBookings = bookings.filter((b) => b.status === 'new').length;
  const openOrders = orders.filter((o) => ['paid', 'packed'].includes(o.status)).length;
  const upcoming = bookings
    .filter((b) => !['completed', 'cancelled'].includes(b.status))
    .sort((a, b) => a.event_date.localeCompare(b.event_date))
    .slice(0, 5);

  return (
    <>
      <PageHeader title="Overview" subtitle="Bookings, orders and customers at a glance." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="New booking requests" value={String(newBookings)} hint="Waiting for a call back" icon={CalendarHeart} loading={loading} />
        <StatCard label="Orders to ship" value={String(openOrders)} hint="Paid or packed" icon={ShoppingCart} loading={loading} />
        <StatCard label="Shop revenue" value={formatMoney(revenue)} hint="Paid orders, all time" icon={IndianRupee} loading={loading} />
        <StatCard label="Customers" value={String(users.filter((u) => u.role === 'customer').length)} icon={Users} loading={loading} />
      </div>

      <div className="mb-3 mt-8 flex items-end justify-between">
        <h2 className="text-lg font-semibold">Upcoming events</h2>
        <Button to="/admin/bookings" variant="outline" className="h-9 px-3">All bookings</Button>
      </div>
      <DataTable
        loading={loading}
        rows={upcoming}
        rowKey={(b) => b.id}
        onRowClick={(b) => navigate(`/admin/bookings/${b.id}`)}
        empty="No upcoming events."
        columns={[
          { header: 'Date', cell: (b) => formatDate(b.event_date) },
          { header: 'Customer', cell: (b) => <span className="font-medium">{b.contact_name}</span> },
          { header: 'Service', cell: (b) => serviceById(b.service_id)?.name },
          { header: 'Guests', cell: (b) => b.guests, className: 'text-right' },
          { header: 'Status', cell: (b) => <StatusBadge status={b.status} /> },
        ]}
      />
    </>
  );
}
