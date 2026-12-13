import { useState, type FormEvent } from 'react';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import PageHeader from '../../../components/dashboard/PageHeader';
import TextareaField from '../../../components/TextareaField';
import { useSettings } from '../../../lib/mock/useMockData';
import { isEmail, isIndianMobile } from '../../../lib/validate';

export default function AdminSettings() {
  const [settings, setSettings] = useSettings();
  const [form, setForm] = useState(settings);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function save(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = 'Enter the store name.';
    if (!isIndianMobile(form.phone)) errs.phone = 'Enter a 10-digit mobile number.';
    if (!isEmail(form.email)) errs.email = 'Enter a valid email.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSettings({ ...form, name: form.name.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Saved in this browser for now. Connected to the API in the backend step." />
      <form onSubmit={save} noValidate className="card max-w-3xl space-y-8 p-5 sm:p-8">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-semibold">Company details</legend>
          <Field label="Company name" name="name" value={form.name} onChange={set('name')} error={errors.name} />
          <Field label="Tagline" name="tagline" value={form.tagline} onChange={set('tagline')} />
          <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
          <Field label="Email" name="email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
          <TextareaField label="Address" name="address" className="sm:col-span-2" rows={3} value={form.address} onChange={set('address')} />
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
