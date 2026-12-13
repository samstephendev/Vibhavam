import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from '../dashboard/DataTable';
import FilterChips from '../dashboard/FilterChips';
import PageHeader from '../dashboard/PageHeader';
import StatusBadge from '../dashboard/StatusBadge';
import { useAuth } from '../../lib/auth';
import { bookingStatuses } from '../../lib/bookingStatus';
import { formatDate } from '../../lib/date';
import { useBookings, useServices } from '../../lib/mock/useMockData';
import { formatMoney } from '../../lib/money';
import { useMockLoading } from '../../lib/useMockLoading';

/** Searchable, filterable bookings table shared by admin and vendor. */
export default function BookingsList({ mode }: { mode: 'admin' | 'vendor' }) {
  const vendorId = useAuth().user?.vendor_id ?? -1;
  const loading = useMockLoading();
  const navigate = useNavigate();
  const [allBookings] = useBookings();
  const bookings = mode === 'admin' ? allBookings : allBookings.filter((b) => b.vendor_id === vendorId);
  const [services] = useServices();
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: bookings.length };
    bookingStatuses.forEach((s) => (c[s] = bookings.filter((b) => b.status === s).length));
    return c;
  }, [bookings]);

  const term = q.trim().toLowerCase();
  const rows = bookings
    .filter((b) => status === 'all' || b.status === status)
    .filter((b) => !term || [b.booking_number, b.contact_name, b.phone, b.venue, b.event_type].some((v) => v.toLowerCase().includes(term)))
    .sort((a, b) => a.event_date.localeCompare(b.event_date));

  return (
    <>
      <PageHeader title="Event bookings" subtitle={mode === 'admin' ? 'Requests from the Book an event page. Open one to call, quote and confirm.' : 'Requests for your services. Open one to call, quote and confirm.'} />
      <div className="mb-4 space-y-3">
        <label className="relative block max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input className="input pl-9" placeholder="Search name, phone, venue or #ref" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search bookings" />
        </label>
        <FilterChips options={bookingStatuses} value={status} onChange={setStatus} counts={counts} />
      </div>
      <DataTable
        loading={loading}
        rows={rows}
        rowKey={(b) => b.id}
        onRowClick={(b) => navigate(`/${mode}/bookings/${b.id}`)}
        empty="No bookings match."
        columns={[
          { header: 'Ref', cell: (b) => <span className="font-mono text-xs">#{b.booking_number}</span> },
          { header: 'Event date', cell: (b) => formatDate(b.event_date) },
          { header: 'Customer', cell: (b) => <div><p className="font-medium">{b.contact_name}</p><p className="text-xs text-ink-muted">{b.phone}</p></div> },
          { header: 'Service', cell: (b) => <div><p>{services.find((s) => s.id === b.service_id)?.name}</p><p className="text-xs text-ink-muted">{b.event_type} · {b.guests} guests</p></div> },
          { header: 'Budget', cell: (b) => formatMoney(b.budget), className: 'text-right' },
          { header: 'Status', cell: (b) => <StatusBadge status={b.status} /> },
        ]}
      />
    </>
  );
}
