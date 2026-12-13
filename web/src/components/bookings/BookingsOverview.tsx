import { CalendarCheck, CalendarClock, IndianRupee, Inbox } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import { formatDate } from '../../lib/date';
import { useBookings, useServices } from '../../lib/mock/useMockData';
import { formatMoney } from '../../lib/money';
import { useMockLoading } from '../../lib/useMockLoading';
import { todayISO } from '../../lib/validate';
import Button from '../Button';
import DataTable from '../dashboard/DataTable';
import PageHeader from '../dashboard/PageHeader';
import StatCard from '../dashboard/StatCard';
import StatusBadge from '../dashboard/StatusBadge';

/** Overview page for admin (all bookings) and vendor (own bookings). */
export default function BookingsOverview({ mode }: { mode: 'admin' | 'vendor' }) {
  const loading = useMockLoading();
  const navigate = useNavigate();
  const vendorId = useAuth().user?.vendor_id ?? -1;
  const [all] = useBookings();
  const [services] = useServices();
  const bookings = mode === 'admin' ? all : all.filter((b) => b.vendor_id === vendorId);

  const today = todayISO();
  const month = today.slice(0, 7);
  const open = bookings.filter((b) => !['completed', 'cancelled'].includes(b.status));
  const upcoming = open.filter((b) => b.event_date >= today).sort((a, b) => a.event_date.localeCompare(b.event_date));
  const won = bookings.filter((b) => ['confirmed', 'completed'].includes(b.status));
  const value = won.reduce((s, b) => s + (mode === 'admin' ? b.quoted_amount ?? 0 : b.vendor_earning ?? 0), 0);

  return (
    <>
      <PageHeader title="Overview" subtitle="Your event bookings at a glance." actions={<Button to={`/${mode}/bookings`} variant="outline">All bookings</Button>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="New requests" value={String(bookings.filter((b) => b.status === 'new').length)} hint="Waiting for a call back" icon={Inbox} loading={loading} />
        <StatCard label="Upcoming this month" value={String(upcoming.filter((b) => b.event_date.startsWith(month)).length)} hint="Not yet completed" icon={CalendarClock} loading={loading} />
        <StatCard label="Confirmed" value={String(bookings.filter((b) => b.status === 'confirmed').length)} hint="Ready to run" icon={CalendarCheck} loading={loading} />
        <StatCard label={mode === 'admin' ? 'Booked value' : 'Earnings'} value={formatMoney(value)} hint="Confirmed and completed" icon={IndianRupee} loading={loading} />
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Next events</h2>
      <DataTable
        loading={loading}
        rows={upcoming.slice(0, 6)}
        rowKey={(b) => b.id}
        onRowClick={(b) => navigate(`/${mode}/bookings/${b.id}`)}
        empty="No upcoming events."
        columns={[
          { header: 'Date', cell: (b) => formatDate(b.event_date) },
          { header: 'Customer', cell: (b) => <span className="font-medium">{b.contact_name}</span> },
          { header: 'Service', cell: (b) => services.find((s) => s.id === b.service_id)?.name },
          { header: 'Venue', cell: (b) => b.venue },
          { header: 'Status', cell: (b) => <StatusBadge status={b.status} /> },
        ]}
      />
    </>
  );
}
