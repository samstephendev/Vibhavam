import { ArrowLeft, Mail, MessageCircle, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../Button';
import EmptyState from '../EmptyState';
import Field from '../Field';
import PageHeader from '../dashboard/PageHeader';
import SelectField from '../SelectField';
import StatusBadge from '../dashboard/StatusBadge';
import TextareaField from '../TextareaField';
import { useAuth } from '../../lib/auth';
import { bookingStatuses, label, timeSlots } from '../../lib/bookingStatus';
import { formatDate } from '../../lib/date';
import { useBookings, useServices } from '../../lib/mock/useMockData';
import { formatMoney } from '../../lib/money';
import type { BookingStatus } from '../../lib/types';

type Mode = 'admin' | 'vendor';

/**
 * One booking with contact buttons and a manage form. Used by admin and vendor.
 * Vendors only open their own bookings and never see the admin's private notes.
 * Keyed by id so the form resets when moving between bookings.
 */
export default function BookingDetailPage({ mode }: { mode: Mode }) {
  const { id } = useParams();
  return <BookingDetail key={id} id={id} mode={mode} />;
}

// Vendors move a booking forward; cancelling stays with the admin.
const vendorStatuses: BookingStatus[] = ['new', 'contacted', 'quoted', 'confirmed', 'completed'];

function BookingDetail({ id, mode }: { id?: string; mode: Mode }) {
  const vendorId = useAuth().user?.vendor_id ?? -1;
  const base = `/${mode}/bookings`;
  const [bookings, setBookings] = useBookings();
  const [services] = useServices();
  const booking = bookings.find((b) => String(b.id) === id && (mode === 'admin' || b.vendor_id === vendorId));
  const [status, setStatus] = useState<BookingStatus>(booking?.status ?? 'new');
  const [quote, setQuote] = useState(booking?.quoted_amount ? String(booking.quoted_amount / 100) : '');
  const [notes, setNotes] = useState(booking?.admin_notes ?? '');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  if (!booking) {
    return <EmptyState icon={<Mail className="h-6 w-6" />} title="Booking not found" text="It may have been removed." action={<Button to={base}>All bookings</Button>} />;
  }

  function save(e: FormEvent) {
    e.preventDefault();
    const amount = quote.trim() === '' ? null : Number(quote);
    if (amount !== null && (!Number.isFinite(amount) || amount < 0)) return setError('Enter the quote in rupees, or leave it empty.');
    if (status === 'quoted' && amount === null) return setError('Add the quote amount before marking it quoted.');
    setError('');
    const paise = amount === null ? null : Math.round(amount * 100);
    // Phase 1: no commission, so the vendor earns the full quote.
    setBookings((all) => all.map((b) => (b.id === booking!.id ? { ...b, status, quoted_amount: paise, vendor_earning: paise, platform_fee: paise === null ? null : 0, admin_notes: notes.trim() } : b)));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const service = services.find((s) => s.id === booking.service_id);
  const rows: [string, string][] = [
    ['Service', service?.name ?? '-'],
    ['Event type', booking.event_type],
    ['Date', `${formatDate(booking.event_date)} · ${timeSlots.find((t) => t.value === booking.time_slot)?.label}`],
    ['Venue', `${booking.venue}, ${booking.city}`],
    ['Guests', String(booking.guests)],
    ['Budget', formatMoney(booking.budget)],
    ['Requested on', formatDate(booking.created_at)],
  ];
  const wa = `https://wa.me/91${booking.phone}`;

  return (
    <>
      <Link to={base} className="mb-4 inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> All bookings
      </Link>
      <PageHeader title={`Booking #${booking.booking_number}`} subtitle={booking.contact_name} actions={<StatusBadge status={booking.status} />} />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-6">
            <h2 className="font-semibold">Event details</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {booking.notes && (
              <div className="mt-5 rounded-control bg-background p-4 text-sm">
                <p className="text-ink-muted">Customer notes</p>
                <p className="mt-1">{booking.notes}</p>
              </div>
            )}
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="font-semibold">Contact</h2>
            <p className="mt-2 text-sm">{booking.contact_name} · {booking.phone} · <span className="break-all">{booking.email || 'no email'}</span></p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:+91${booking.phone}`} className="inline-flex h-10 items-center gap-2 rounded-control border border-line px-4 text-sm font-semibold hover:border-ink"><Phone className="h-4 w-4" /> Call</a>
              <a href={wa} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-control border border-line px-4 text-sm font-semibold hover:border-ink"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              {booking.email && (
                <a href={`mailto:${booking.email}`} className="inline-flex h-10 items-center gap-2 rounded-control border border-line px-4 text-sm font-semibold hover:border-ink"><Mail className="h-4 w-4" /> Email</a>
              )}
            </div>
          </section>
        </div>

        <form onSubmit={save} className="card h-fit space-y-4 p-5 sm:p-6 lg:sticky lg:top-24">
          <h2 className="font-semibold">Manage booking</h2>
          <SelectField label="Status" name="status" value={status} onChange={(e) => setStatus(e.target.value as BookingStatus)} options={(mode === 'admin' ? bookingStatuses : vendorStatuses.includes(booking.status) ? vendorStatuses : [booking.status]).map((s) => ({ value: s, label: label(s) }))} />
          <Field label="Quote (₹)" name="quote" type="number" inputMode="numeric" min={0} value={quote} onChange={(e) => setQuote(e.target.value)} />
          {mode === 'admin' && (
            <TextareaField label="Internal notes" name="admin_notes" placeholder="Only admins see this" value={notes} onChange={(e) => setNotes(e.target.value)} />
          )}
          {error && <p className="text-sm text-primary">{error}</p>}
          <Button type="submit" className="w-full">{saved ? 'Saved' : 'Save changes'}</Button>
        </form>
      </div>
    </>
  );
}
