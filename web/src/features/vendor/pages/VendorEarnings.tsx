import { IndianRupee, Percent, Wallet } from 'lucide-react';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatCard from '../../../components/dashboard/StatCard';
import { formatMoney } from '../../../lib/money';
import { useMockLoading } from '../../../lib/useMockLoading';
import { isEarned, useVendorData } from '../useVendorData';

const monthFmt = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' });

export default function VendorEarnings() {
  const loading = useMockLoading();
  const { lines } = useVendorData();
  const earned = lines.filter(isEarned);

  const sales = earned.reduce((s, l) => s + l.price * l.quantity, 0);
  const fees = earned.reduce((s, l) => s + l.platform_fee, 0);
  const net = earned.reduce((s, l) => s + l.vendor_earning, 0);

  const byMonth = Object.values(
    earned.reduce<Record<string, { month: string; items: number; sales: number; net: number }>>((acc, l) => {
      const key = l.created_at.slice(0, 7);
      acc[key] ??= { month: key, items: 0, sales: 0, net: 0 };
      acc[key].items += l.quantity;
      acc[key].sales += l.price * l.quantity;
      acc[key].net += l.vendor_earning;
      return acc;
    }, {}),
  ).sort((a, b) => b.month.localeCompare(a.month));

  return (
    <>
      <PageHeader title="Earnings" subtitle="Paid items only. Payouts arrive in Phase 2." />
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Sales" value={formatMoney(sales)} icon={IndianRupee} loading={loading} />
        <StatCard label="Platform fees" value={formatMoney(fees)} hint="0% commission in Phase 1" icon={Percent} loading={loading} />
        <StatCard label="Your earnings" value={formatMoney(net)} icon={Wallet} loading={loading} />
      </div>
      <h2 className="mb-3 mt-8 text-lg font-semibold">By month</h2>
      <DataTable
        loading={loading}
        rows={byMonth}
        rowKey={(m) => m.month}
        empty="No paid sales yet."
        columns={[
          { header: 'Month', cell: (m) => monthFmt.format(new Date(`${m.month}-01T00:00:00`)) },
          { header: 'Items sold', cell: (m) => m.items, className: 'text-right' },
          { header: 'Sales', cell: (m) => formatMoney(m.sales), className: 'text-right' },
          { header: 'Earnings', cell: (m) => <span className="font-semibold">{formatMoney(m.net)}</span>, className: 'text-right' },
        ]}
      />
    </>
  );
}
