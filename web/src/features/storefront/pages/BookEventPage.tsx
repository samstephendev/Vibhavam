import { CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import SelectField from '../../../components/SelectField';
import TextareaField from '../../../components/TextareaField';
import { useAuth } from '../../../lib/auth';
import { eventTypes, timeSlots } from '../../../lib/bookingStatus';
import { BOOKINGS_KEY, mockBookings } from '../../../lib/mock/bookings';
import { useServices, useSettings } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import type { EventBooking } from '../../../lib/types';
import { readStored } from '../../../lib/usePersistentState';
import { isEmail, isIndianMobile, todayISO } from '../../../lib/validate';
import { store } from '../data/store';

type Form = Record<'service_id' | 'event_type' | 'event_date' | 'time_slot' | 'venue' | 'city' | 'guests' | 'budget' | 'contact_name' | 'phone' | 'email' | 'notes', string>;

function validate(f: Form): Partial<Form> {
  const e: Partial<Form> = {};
  if (!f.event_date) e.event_date = 'Pick the event date.';
  else if (f.event_date <= todayISO()) e.event_date = 'Pick a date after today.';
  if (f.venue.trim().length < 3) e.venue = 'Enter the venue or "Not decided".';
  if (f.city.trim().length < 2) e.city = 'Enter the city.';
  const guests = Number(f.guests);
  if (!Number.isInteger(guests) || guests < 10 || guests > 20000) e.guests = 'Enter guests between 10 and 20,000.';
  const budget = Number(f.budget);
  if (!Number.isFinite(budget) || budget < 10000) e.budget = 'Budget should be at least ₹10,000.';
  if (f.contact_name.trim().length < 2) e.contact_name = 'Enter your name.';
  if (!isIndianMobile(f.phone)) e.phone = 'Enter a 10-digit mobile number.';
  if (!isEmail(f.email)) e.email = 'Enter a valid email.';
  if (f.notes.length > 1000) e.notes = 'Keep notes under 1,000 characters.';
  return e;
}

export default function BookEventPage() {
  const [params] = useSearchParams();
  const { user } = useAuth();
  const [allServices] = useServices();
  const eventServices = allServices.filter((s) => s.is_active);
  const preset = eventServices.find((s) => s.slug === params.get('service')) ?? eventServices[0];
  const [form, setForm] = useState<Form>({
    service_id: String(preset?.id ?? ''),
    event_type: 'Wedding',
    event_date: '',
    time_slot: 'full-day',
    venue: '',
    city: 'Madurai',
    guests: '',
    budget: '',
    contact_name: user?.name ?? '',
    phone: user?.phone ?? '',
    email: user?.email ?? '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [saveError, setSaveError] = useState('');
  const [sent, setSent] = useState<EventBooking | null>(null);
  const [settings] = useSettings();

  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const service = eventServices.find((s) => String(s.id) === form.service_id) ?? preset;

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length || !service) return;

    // Mock: saved in this browser so it shows up in the admin panel. Later: POST /api/bookings.
    const all = readStored<EventBooking[]>(BOOKINGS_KEY, mockBookings);
    const id = Math.max(0, ...all.map((b) => b.id)) + 1;
    const booking: EventBooking = {
      id,
      booking_number: `VB${2400 + id}`,
      user_id: user?.id ?? null,
      vendor_id: service.vendor_id,
      service_id: service.id,
      event_type: form.event_type,
      event_date: form.event_date,
      time_slot: form.time_slot as EventBooking['time_slot'],
      venue: form.venue.trim(),
      city: form.city.trim(),
      guests: Number(form.guests),
      budget: Math.round(Number(form.budget) * 100),
      currency: 'INR',
      contact_name: form.contact_name.trim(),
      phone: form.phone.replace(/\D/g, '').slice(-10),
      email: form.email.trim(),
      notes: form.notes.trim(),
      status: 'new',
      quoted_amount: null,
      vendor_earning: null,
      platform_fee: null,
      admin_notes: '',
      created_at: todayISO(),
    };
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify([booking, ...all]));
    } catch {
      setSaveError(`Could not send your request. Please call us on ${store.phones[0]}.`);
      return;
    }
    setSaveError('');
    setSent(booking);
    window.scrollTo(0, 0);
  }

  if (!settings.accept_bookings || !service) {
    return (
      <div className="container-page flex justify-center pt-10 sm:pt-16">
        <div className="card w-full max-w-lg p-6 text-center sm:p-10">
          <h1 className="text-2xl font-bold">Online booking is paused</h1>
          <p className="mt-2 text-sm text-ink-muted">Please call us on {settings.phone} to plan your event.</p>
          <Button to="/" className="mt-8">Back to home</Button>
        </div>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="container-page flex justify-center pt-10 sm:pt-16">
        <div className="card w-full max-w-lg p-6 text-center sm:p-10">
          <CheckCircle2 className="mx-auto h-14 w-14 text-success" strokeWidth={1.5} />
          <h1 className="mt-4 text-2xl font-bold">Booking request sent</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Reference <span className="font-semibold text-ink">#{sent.booking_number}</span>. Our team will call you within one working day to plan the details and share a quote.
          </p>
          <Button to="/" className="mt-8">Back to home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page grid gap-8 py-8 lg:grid-cols-[1fr_340px] lg:items-start">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Book an event</h1>
        <p className="mt-2 text-sm text-ink-muted">Tell us about your event. No payment now: we call you, plan it together and send a quote.</p>

        <form onSubmit={submit} noValidate className="card mt-6 space-y-8 p-5 sm:p-8">
          <fieldset className="space-y-4">
            <legend className="mb-2 text-base font-semibold">Event</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField label="Service" name="service_id" value={form.service_id} onChange={set('service_id')} options={eventServices.map((s) => ({ value: String(s.id), label: s.name }))} />
              <SelectField label="Event type" name="event_type" value={form.event_type} onChange={set('event_type')} options={eventTypes.map((t) => ({ value: t, label: t }))} />
              <Field label="Event date" name="event_date" type="date" min={todayISO()} value={form.event_date} onChange={set('event_date')} error={errors.event_date} />
              <SelectField label="Time" name="time_slot" value={form.time_slot} onChange={set('time_slot')} options={timeSlots} />
              <Field label="Venue" name="venue" placeholder="Hall name, or Not decided" value={form.venue} onChange={set('venue')} error={errors.venue} />
              <Field label="City" name="city" value={form.city} onChange={set('city')} error={errors.city} />
              <Field label="Number of guests" name="guests" type="number" inputMode="numeric" min={10} value={form.guests} onChange={set('guests')} error={errors.guests} />
              <Field label="Approx. budget (₹)" name="budget" type="number" inputMode="numeric" min={10000} step={1000} value={form.budget} onChange={set('budget')} error={errors.budget} />
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="mb-2 text-base font-semibold">Your details</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="contact_name" autoComplete="name" value={form.contact_name} onChange={set('contact_name')} error={errors.contact_name} />
              <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
              <Field label="Email" name="email" type="email" autoComplete="email" className="sm:col-span-2" value={form.email} onChange={set('email')} error={errors.email} />
            </div>
            <TextareaField label="Anything else? (optional)" name="notes" placeholder="Theme, colours, rituals, must-haves…" value={form.notes} onChange={set('notes')} error={errors.notes} />
          </fieldset>

          {saveError && <p className="text-sm text-primary" role="alert">{saveError}</p>}
          <Button type="submit" className="w-full sm:w-auto"><CalendarCheck className="h-4 w-4" /> Send booking request</Button>
        </form>
      </div>

      <aside className="card space-y-4 p-6 lg:sticky lg:top-28">
        <h2 className="font-semibold">{service.name}</h2>
        <p className="text-sm text-ink-muted">{service.summary}</p>
        <p className="text-sm">Starts from <span className="font-semibold">{formatMoney(service.starting_price)}</span></p>
        <div className="border-t border-line pt-4 text-sm text-ink-muted">
          <p>Prefer to talk?</p>
          <a href={`tel:+91${store.phones[0].replace(/\D/g, '')}`} className="mt-1 inline-flex items-center gap-2 font-semibold text-ink hover:text-primary">
            <Phone className="h-4 w-4" /> {store.phones[0]}
          </a>
        </div>
      </aside>
    </div>
  );
}
