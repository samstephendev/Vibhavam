import { ArrowLeft, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import { serviceGroups } from '../../lib/mock/services';
import { useServices } from '../../lib/mock/useMockData';
import type { EventService, ServiceGroup } from '../../lib/types';
import Button from '../Button';
import EmptyState from '../EmptyState';
import Field from '../Field';
import PageHeader from '../dashboard/PageHeader';
import SelectField from '../SelectField';
import TextareaField from '../TextareaField';

const slugify = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Add or edit an event service. Admin edits any; a vendor only their own. */
export default function ServiceForm({ mode }: { mode: 'admin' | 'vendor' }) {
  const vendorId = useAuth().user?.vendor_id ?? -1;
  const { id } = useParams();
  const navigate = useNavigate();
  const base = `/${mode}/services`;
  const [services, setServices] = useServices();
  const existing = id ? services.find((s) => String(s.id) === id && (mode === 'admin' || s.vendor_id === vendorId)) : undefined;

  const [form, setForm] = useState({
    name: existing?.name ?? '',
    group: existing?.group ?? 'weddings',
    summary: existing?.summary ?? '',
    description: existing?.description ?? '',
    highlights: existing?.highlights.join('\n') ?? '',
    starting_price: existing ? String(existing.starting_price / 100) : '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (id && !existing) {
    return <EmptyState icon={<Sparkles className="h-6 w-6" />} title="Service not found" text="It may have been removed." action={<Button to={base}>All services</Button>} />;
  }

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function save(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const price = Number(form.starting_price);
    const slug = slugify(form.name);
    if (form.name.trim().length < 3) errs.name = 'Enter a service name.';
    else if (services.some((s) => s.slug === slug && s.id !== existing?.id)) errs.name = 'A service with this name already exists.';
    if (form.summary.trim().length < 10) errs.summary = 'Add a one-line summary (10+ characters).';
    if (form.description.trim().length < 20) errs.description = 'Describe the service (20+ characters).';
    if (form.starting_price.trim() === '' || !(price >= 0)) errs.starting_price = 'Enter a starting price in rupees.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const data = {
      name: form.name.trim(),
      slug,
      group: form.group as ServiceGroup,
      summary: form.summary.trim(),
      description: form.description.trim(),
      highlights: form.highlights.split('\n').map((h) => h.trim()).filter(Boolean).slice(0, 10),
      starting_price: Math.round(price * 100),
    };
    setServices((all) => {
      if (existing) return all.map((s) => (s.id === existing.id ? { ...s, ...data } : s));
      const created: EventService = { id: Math.max(0, ...all.map((s) => s.id)) + 1, vendor_id: vendorId, currency: 'INR', is_active: true, ...data };
      return [...all, created];
    });
    navigate(base);
  }

  return (
    <>
      <Link to={base} className="mb-4 inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Services
      </Link>
      <PageHeader title={existing ? 'Edit service' : 'Add service'} />
      <form onSubmit={save} noValidate className="card max-w-3xl space-y-4 p-5 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
          <Field label="Service name" name="name" value={form.name} onChange={set('name')} error={errors.name} />
          <SelectField label="Group" name="group" value={form.group} onChange={set('group')} options={serviceGroups.map((g) => ({ value: g.key, label: g.label }))} />
        </div>
        <Field label="One-line summary (shown on cards)" name="summary" value={form.summary} onChange={set('summary')} error={errors.summary} />
        <TextareaField label="Description" name="description" rows={5} value={form.description} onChange={set('description')} error={errors.description} />
        <TextareaField label="What's included (one per line)" name="highlights" rows={5} value={form.highlights} onChange={set('highlights')} />
        <Field label="Starting price (₹)" name="starting_price" type="number" min={0} className="max-w-xs" value={form.starting_price} onChange={set('starting_price')} error={errors.starting_price} />
        <Button type="submit">{existing ? 'Save changes' : 'Add service'}</Button>
      </form>
    </>
  );
}
