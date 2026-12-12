import { IndianRupee, LayoutGrid, Package, ShoppingCart } from 'lucide-react';
import DashboardLayout, { type NavItem } from '../../components/dashboard/DashboardLayout';

const nav: NavItem[] = [
  { to: '/vendor', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/vendor/products', label: 'Products', icon: Package },
  { to: '/vendor/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/vendor/earnings', label: 'Earnings', icon: IndianRupee },
];

export default function VendorLayout() {
  return <DashboardLayout area="Vendor" nav={nav} />;
}
