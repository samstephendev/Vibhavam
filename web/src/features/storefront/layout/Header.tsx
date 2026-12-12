import { CalendarHeart, LayoutDashboard, ShoppingBag, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../../components/Logo';
import ThemeToggle from '../../../components/ThemeToggle';
import { homeFor, useAuth } from '../../../lib/auth';
import { useCart } from '../cart/CartContext';
import SearchBox from './SearchBox';

const nav = [
  { to: '/shop', label: 'Shop all' },
  { to: '/shop?category=wedding-cards', label: 'Wedding cards' },
  { to: '/shop?category=return-gifts', label: 'Return gifts' },
  { to: '/book', label: 'Book an event' },
];

export default function Header() {
  const { count } = useCart();
  const { user } = useAuth();
  const dashboard = user && user.role !== 'customer' ? homeFor(user.role) : null;
  const icon = 'relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary-soft';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="bg-secondary py-1.5 text-center text-xs text-white">
        Free delivery on orders above ₹999<span className="hidden sm:inline"> · Bulk orders for weddings welcome</span>
      </div>
      <div className="container-page flex h-16 items-center gap-4">
        <Link to="/" className="shrink-0" aria-label="Vaibhavam home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-full px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <SearchBox className="ml-auto hidden w-72 md:block" />
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Link to="/book" className={`${icon} lg:hidden`} aria-label="Book an event">
            <CalendarHeart className="h-5 w-5" />
          </Link>
          <ThemeToggle />
          {dashboard ? (
            <Link to={dashboard} className={icon} aria-label="Dashboard">
              <LayoutDashboard className="h-5 w-5" />
            </Link>
          ) : (
            <Link to="/login" className={icon} aria-label={user ? `Signed in as ${user.name}` : 'Account'}>
              <User className="h-5 w-5" />
            </Link>
          )}
          <Link to="/cart" className={icon} aria-label={`Cart, ${count} items`}>
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-white">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>
        </div>
      </div>
      <div className="container-page pb-3 md:hidden">
        <SearchBox />
      </div>
    </header>
  );
}
