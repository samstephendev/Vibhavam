import { CheckCircle2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import SelectField from '../../../components/SelectField';
import TextareaField from '../../../components/TextareaField';
import { useAuth } from '../../../lib/auth';
import { saveBooking } from '../../../lib/mock/saveBooking';
import { useServices, useSettings } from '../../../lib/mock/useMockData';
import { isIndianMobile, todayISO } from '../../../lib/validate';
import { store } from '../data/store';

type Form = Record<'name' | 'phone' | 'service_id' | 'event_date' | 'guests' | 'details', string>;

/** Short enquiry: fewer fields than /book. Lands in admin Bookings as a "new" request. */
export default function EnquiryForm() {
  const { user } = useAuth();
  const [settings] = useSettings();
  const [all] = useServices();
  const services = all.filter((s) => s.is_active);
  const [form, setForm] = useState<Form>({ name: user?.name ?? '', phone: user?.phone ?? '', service_id: String(services[0]?.id ?? ''), event_date: '', guests: '', details: '' });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [sent, setSent] = useState('');
  const [saveError, setSaveError] = useState('');

  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (!settings.accept_bookings || services.length === 0) {
    return <p className="text-sm text-ink-muted">Please call us on {settings.phone} to plan your event.</p>;
  }
  if (sent) {
    return (
      <div className="flex items-start gap-3" role="status">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
        <p className="text-sm">Thank you. Reference <span className="font-semibold">#{sent}</span>. We will call you within one working day.</p>
      </div>
    );
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    setSaveError('');
    const errs: Partial<Form> = {};
    const guests = Number(form.guests);
    if (form.name.trim().length < 2) errs.name = 'Enter your name.';
    if (!isIndianMobile(form.phone)) errs.phone = 'Enter a 10-digit mobile number.';
    if (!form.event_date || form.event_date <= todayISO()) errs.event_date = 'Pick a date after today.';
    if (!Number.isInteger(guests) || guests < 10 || guests > 20000) errs.guests = '10 to 20,000 guests.';
    if (form.details.length > 1000) errs.details = 'Keep it under 1,000 characters.';
    setErrors(errs);
    const service = services.find((s) => String(s.id) === form.service_id);
    if (Object.keys(errs).length) return;
    if (!service) {
      setSaveError('Please pick a service from the list.');
      return;
    }
    try {
      const b = saveBooking({
        user_id: user?.id ?? null,
        vendor_id: service.vendor_id,
        service_id: service.id,
        event_type: 'Enquiry',
        event_date: form.event_date,
        time_slot: 'full-day',
        venue: 'To be decided',
        city: 'Madurai',
        guests,
        budget: 0,
        contact_name: form.name.trim(),
        phone: form.phone.replace(/\D/g, '').slice(-10),
        email: user?.email ?? '',
        notes: form.details.trim(),
      });
      setSent(b.booking_number);
    } catch {
      setSaveError(`Could not send. Please call us on ${store.phones[0]}.`);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label="Your name" name="enq_name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
      <Field label="Mobile number" name="enq_phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
      <SelectField label="What are you planning?" name="enq_service" value={form.service_id} onChange={set('service_id')} options={services.map((s) => ({ value: String(s.id), label: s.name }))} />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Date" name="enq_date" type="date" min={todayISO()} value={form.event_date} onChange={set('event_date')} error={errors.event_date} />
        <Field label="Guests" name="enq_guests" type="number" inputMode="numeric" min={10} value={form.guests} onChange={set('guests')} error={errors.guests} />
      </div>
      <TextareaField label="Tell us a little (optional)" name="enq_details" rows={3} className="sm:col-span-2" value={form.details} onChange={set('details')} error={errors.details} />
      {saveError && <p className="text-sm text-primary sm:col-span-2" role="alert">{saveError}</p>}
      <div className="sm:col-span-2"><Button type="submit"><Send className="h-4 w-4" /> Send enquiry</Button></div>
    </form>
  );
}
