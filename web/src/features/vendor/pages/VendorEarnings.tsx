import { IndianRupee, Percent, Wallet } from 'lucide-react';
import DataTable from '../../../components/dashboard/DataTable';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatCard from '../../../components/dashboard/StatCard';
import { useAuth } from '../../../lib/auth';
import { useBookings } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import { useMockLoading } from '../../../lib/useMockLoading';

const monthFmt = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' });

export default function VendorEarnings() {
  const loading = useMockLoading();
  const vendorId = useAuth().user?.vendor_id ?? -1;
  const [all] = useBookings();
  // Money counts once a booking is confirmed or completed.
  const won = all.filter((b) => b.vendor_id === vendorId && ['confirmed', 'completed'].includes(b.status) && b.quoted_amount !== null);

  const sum = (f: (b: (typeof won)[number]) => number) => won.reduce((s, b) => s + f(b), 0);
  const total = sum((b) => b.quoted_amount ?? 0);
  const fees = sum((b) => b.platform_fee ?? 0);
  const net = sum((b) => b.vendor_earning ?? 0);

  const byMonth = Object.values(
    won.reduce<Record<string, { month: string; events: number; total: number; net: number }>>((acc, b) => {
      const key = b.event_date.slice(0, 7);
      acc[key] ??= { month: key, events: 0, total: 0, net: 0 };
      acc[key].events += 1;
      acc[key].total += b.quoted_amount ?? 0;
      acc[key].net += b.vendor_earning ?? 0;
      return acc;
    }, {}),
  ).sort((a, b) => b.month.localeCompare(a.month));

  return (
    <>
      <PageHeader title="Earnings" subtitle="From confirmed and completed bookings, by event month. Payouts arrive in Phase 2." />
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Booked value" value={formatMoney(total)} icon={IndianRupee} loading={loading} />
        <StatCard label="Platform fees" value={formatMoney(fees)} hint="0% commission in Phase 1" icon={Percent} loading={loading} />
        <StatCard label="Your earnings" value={formatMoney(net)} icon={Wallet} loading={loading} />
      </div>
      <h2 className="mb-3 mt-8 text-lg font-semibold">By month</h2>
      <DataTable
        loading={loading}
        rows={byMonth}
        rowKey={(m) => m.month}
        empty="No confirmed bookings yet."
        columns={[
          { header: 'Month', cell: (m) => monthFmt.format(new Date(`${m.month}-01T00:00:00`)) },
          { header: 'Events', cell: (m) => m.events, className: 'text-right' },
          { header: 'Booked value', cell: (m) => formatMoney(m.total), className: 'text-right' },
          { header: 'Earnings', cell: (m) => <span className="font-semibold">{formatMoney(m.net)}</span>, className: 'text-right' },
        ]}
      />
    </>
  );
}
