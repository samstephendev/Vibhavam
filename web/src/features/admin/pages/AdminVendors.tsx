import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatusBadge from '../../../components/dashboard/StatusBadge';
import { formatDate } from '../../../lib/date';
import { useProducts, useVendors } from '../../../lib/mock/useMockData';

export default function AdminVendors() {
  const [vendors] = useVendors();
  const [products] = useProducts();

  return (
    <>
      <PageHeader title="Vendors" subtitle="Phase 1 has one vendor: the Vaibhavam store. Vendor sign-up and approval come in Phase 2." />
      <DataTable
        rows={vendors}
        rowKey={(v) => v.id}
        columns={[
          { header: 'Vendor', cell: (v) => <span className="font-medium">{v.name}</span> },
          { header: 'Products', cell: (v) => products.filter((p) => p.vendor_id === v.id).length, className: 'text-right' },
          { header: 'Commission', cell: (v) => `${v.commission_percent}%`, className: 'text-right' },
          { header: 'Since', cell: (v) => formatDate(v.created_at) },
          { header: 'Status', cell: (v) => <StatusBadge status={v.status} /> },
        ]}
      />
    </>
  );
}
