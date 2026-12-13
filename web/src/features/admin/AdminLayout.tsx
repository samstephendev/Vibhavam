import { CalendarHeart, Cog, LayoutGrid, Sparkles, Store, Users } from 'lucide-react';
import DashboardLayout, { type NavItem } from '../../components/dashboard/DashboardLayout';

const nav: NavItem[] = [
  { to: '/admin', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/admin/bookings', label: 'Event bookings', icon: CalendarHeart },
  { to: '/admin/services', label: 'Services', icon: Sparkles },
  { to: '/admin/vendors', label: 'Vendors', icon: Store },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/settings', label: 'Settings', icon: Cog },
];

export default function AdminLayout() {
  return <DashboardLayout area="Admin" nav={nav} />;
}
