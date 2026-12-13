import { CalendarCheck, LayoutDashboard, User } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Logo from '../../../components/Logo';
import ThemeToggle from '../../../components/ThemeToggle';
import { homeFor, useAuth } from '../../../lib/auth';
import { store } from '../data/store';
import ServicesMenu from './ServicesMenu';

const nav = [
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];
const mobileNav = [{ to: '/services', label: 'Services' }, ...nav];

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition ${isActive ? 'text-primary' : 'text-ink-muted hover:text-ink'}`;

export default function Header() {
  const { user } = useAuth();
  const dashboard = user && user.role !== 'customer' ? homeFor(user.role) : null;
  const icon = 'relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary-soft';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="bg-secondary py-1.5 text-center text-xs text-white">
        Event architects in Madurai since 2005<span className="hidden sm:inline"> · Call {store.phones[0]}</span>
      </div>
      <div className="container-page flex h-16 items-center gap-4">
        <Link to="/" className="shrink-0" aria-label="Vaibhavam home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          <ServicesMenu />
          {nav.map((n) => <NavLink key={n.to} to={n.to} className={linkCls}>{n.label}</NavLink>)}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          {dashboard ? (
            <Link to={dashboard} className={icon} aria-label="Dashboard"><LayoutDashboard className="h-5 w-5" /></Link>
          ) : (
            <Link to="/login" className={icon} aria-label={user ? `Signed in as ${user.name}` : 'Sign in'}><User className="h-5 w-5" /></Link>
          )}
          <Link to="/book" className="ml-1 inline-flex h-10 items-center gap-2 rounded-control bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover">
            <CalendarCheck className="h-4 w-4" /> <span>Book<span className="hidden sm:inline"> an event</span></span>
          </Link>
        </div>
      </div>
      <nav className="container-page flex gap-1 overflow-x-auto pb-2 lg:hidden">
        {mobileNav.map((n) => <NavLink key={n.to} to={n.to} className={linkCls}>{n.label}</NavLink>)}
      </nav>
    </header>
  );
}
