import { Pencil, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import { serviceGroups } from '../../lib/mock/services';
import { useServices, useVendors } from '../../lib/mock/useMockData';
import { formatMoney } from '../../lib/money';
import { useMockLoading } from '../../lib/useMockLoading';
import Button from '../Button';
import DataTable from '../dashboard/DataTable';
import PageHeader from '../dashboard/PageHeader';

/** Event services table shared by admin (all services) and vendor (own services). */
export default function ServicesList({ mode }: { mode: 'admin' | 'vendor' }) {
  const vendorId = useAuth().user?.vendor_id ?? -1;
  const loading = useMockLoading();
  const [all, setServices] = useServices();
  const [vendors] = useVendors();
  const services = mode === 'admin' ? all : all.filter((s) => s.vendor_id === vendorId);
  const base = `/${mode}/services`;

  const toggle = (id: number) =>
    setServices((list) => list.map((s) => (s.id === id && (mode === 'admin' || s.vendor_id === vendorId) ? { ...s, is_active: !s.is_active } : s)));

  return (
    <>
      <PageHeader
        title={mode === 'admin' ? 'Services' : 'My services'}
        subtitle="These appear on the website and in the booking form. Untick Shown to hide one."
        actions={<Button to={`${base}/new`}><Plus className="h-4 w-4" /> Add service</Button>}
      />
      <DataTable
        loading={loading}
        rows={services}
        rowKey={(s) => s.id}
        empty="No services yet."
        columns={[
          { header: 'Service', cell: (s) => <div><p className="font-medium">{s.name}</p><p className="text-xs text-ink-muted">{s.summary}</p></div> },
          { header: 'Group', cell: (s) => serviceGroups.find((g) => g.key === s.group)?.label },
          ...(mode === 'admin' ? [{ header: 'Vendor', cell: (s: (typeof services)[number]) => vendors.find((v) => v.id === s.vendor_id)?.name ?? '-' }] : []),
          { header: 'From', cell: (s) => formatMoney(s.starting_price), className: 'text-right' },
          {
            header: 'Shown',
            className: 'text-center',
            cell: (s) => <input type="checkbox" className="h-4 w-4 accent-primary" checked={s.is_active} onChange={() => toggle(s.id)} aria-label={`Show ${s.name} on the website`} />,
          },
          {
            header: 'Edit',
            className: 'text-right',
            cell: (s) => (
              <Link to={`${base}/${s.id}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-secondary-soft hover:text-ink" aria-label={`Edit ${s.name}`}>
                <Pencil className="h-4 w-4" />
              </Link>
            ),
          },
        ]}
      />
    </>
  );
}
