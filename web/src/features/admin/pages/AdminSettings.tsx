import { useState, type FormEvent } from 'react';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import PageHeader from '../../../components/dashboard/PageHeader';
import TextareaField from '../../../components/TextareaField';
import { useSettings } from '../../../lib/mock/useMockData';
import { isEmail, isIndianMobile } from '../../../lib/validate';

export default function AdminSettings() {
  const [settings, setSettings] = useSettings();
  const [form, setForm] = useState({
    ...settings,
    free_shipping_from: String(settings.free_shipping_from / 100),
    shipping_fee: String(settings.shipping_fee / 100),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function save(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Enter the store name.';
    if (!isIndianMobile(form.phone)) errs.phone = 'Enter a 10-digit mobile number.';
    if (!isEmail(form.email)) errs.email = 'Enter a valid email.';
    if (!(Number(form.free_shipping_from) >= 0)) errs.free_shipping_from = 'Enter an amount in rupees.';
    if (!(Number(form.shipping_fee) >= 0)) errs.shipping_fee = 'Enter an amount in rupees.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSettings({
      ...form,
      name: form.name.trim(),
      free_shipping_from: Math.round(Number(form.free_shipping_from) * 100),
      shipping_fee: Math.round(Number(form.shipping_fee) * 100),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <>
      <PageHeader title="Store settings" subtitle="Saved in this browser for now. Connected to the API in the backend step." />
      <form onSubmit={save} noValidate className="card max-w-3xl space-y-8 p-5 sm:p-8">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-semibold">Store details</legend>
          <Field label="Store name" name="name" value={form.name} onChange={set('name')} error={errors.name} />
          <Field label="Tagline" name="tagline" value={form.tagline} onChange={set('tagline')} />
          <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
          <Field label="Email" name="email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
          <TextareaField label="Address" name="address" className="sm:col-span-2" rows={3} value={form.address} onChange={set('address')} />
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-semibold">Shipping (INR)</legend>
          <Field label="Free delivery from (₹)" name="free_shipping_from" type="number" min={0} value={form.free_shipping_from} onChange={set('free_shipping_from')} error={errors.free_shipping_from} />
          <Field label="Delivery fee (₹)" name="shipping_fee" type="number" min={0} value={form.shipping_fee} onChange={set('shipping_fee')} error={errors.shipping_fee} />
        </fieldset>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-primary" checked={form.accept_bookings} onChange={(e) => setForm((f) => ({ ...f, accept_bookings: e.target.checked }))} />
          Accept event booking requests on the website
        </label>
        <Button type="submit">{saved ? 'Saved' : 'Save settings'}</Button>
      </form>
    </>
  );
}
