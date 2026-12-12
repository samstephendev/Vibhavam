import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsLeft, ChevronsRight, LogOut, Menu, Store, X, type LucideIcon } from 'lucide-react';
import { Suspense, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import { usePersistentState } from '../../lib/usePersistentState';
import Logo from '../Logo';
import Skeleton from '../Skeleton';
import ThemeToggle from '../ThemeToggle';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

/** Shared shell for the vendor and admin areas: collapsible sidebar on desktop, drawer on mobile. */
export default function DashboardLayout({ area, nav }: { area: string; nav: NavItem[] }) {
  const [collapsed, setCollapsed] = usePersistentState('vaibhavam.sidebarCollapsed', false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // The drawer remembers the page it was opened on, so navigating closes it.
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawer = drawerPath === pathname;
  const setDrawer = (open: boolean) => setDrawerPath(open ? pathname : null);

  function signOut() {
    logout();
    navigate('/login');
  }

  const links = (compact: boolean) => (
    <nav className="flex flex-1 flex-col gap-1 p-3">
      {nav.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          title={compact ? label : undefined}
          className={({ isActive }) =>
            `flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition ${
              isActive ? 'bg-primary-soft text-primary dark:text-red-300' : 'text-ink-muted hover:bg-secondary-soft hover:text-ink'
            } ${compact ? 'justify-center px-0' : ''}`
          }
        >
          <Icon className="h-5 w-5 shrink-0" />
          {!compact && label}
        </NavLink>
      ))}
      <Link
        to="/"
        title={compact ? 'View store' : undefined}
        className={`mt-auto flex h-11 items-center gap-3 rounded-control px-3 text-sm font-medium text-ink-muted hover:bg-secondary-soft hover:text-ink ${compact ? 'justify-center px-0' : ''}`}
      >
        <Store className="h-5 w-5 shrink-0" />
        {!compact && 'View store'}
      </Link>
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-[width] lg:flex ${collapsed ? 'w-[72px]' : 'w-60'}`}>
        <div className={`flex h-16 items-center border-b border-line ${collapsed ? 'justify-center' : 'justify-between px-4'}`}>
          {!collapsed && <Logo className="h-8 w-auto" />}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-secondary-soft hover:text-ink"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
          </button>
        </div>
        {links(collapsed)}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-surface shadow-soft lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              aria-label={`${area} menu`}
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-4">
                <Logo className="h-8 w-auto" />
                <button type="button" onClick={() => setDrawer(false)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-secondary-soft" aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {links(false)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-line bg-surface/95 px-4 backdrop-blur sm:px-6">
          <button type="button" onClick={() => setDrawer(true)} className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary-soft lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary dark:text-red-300">{area}</span>
          <div className="ml-auto flex items-center gap-1">
            <span className="mr-2 hidden text-sm text-ink-muted sm:inline">{user?.name}</span>
            <ThemeToggle />
            <button type="button" onClick={signOut} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary-soft" aria-label="Sign out" title="Sign out">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Suspense fallback={<div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-64 w-full" /></div>}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}
