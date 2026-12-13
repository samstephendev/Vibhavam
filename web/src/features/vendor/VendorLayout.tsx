import { CalendarHeart, IndianRupee, LayoutGrid, Sparkles } from 'lucide-react';
import DashboardLayout, { type NavItem } from '../../components/dashboard/DashboardLayout';

const nav: NavItem[] = [
  { to: '/vendor', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/vendor/bookings', label: 'Bookings', icon: CalendarHeart },
  { to: '/vendor/services', label: 'My services', icon: Sparkles },
  { to: '/vendor/earnings', label: 'Earnings', icon: IndianRupee },
];

export default function VendorLayout() {
  return <DashboardLayout area="Vendor" nav={nav} />;
}
