import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useCart } from '../cart/CartContext';
import { categories } from '../data/categories';

function SearchBox({ onDone }: { onDone?: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/products${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
    onDone?.();
  };
  return (
    <form onSubmit={submit} className="relative w-full">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search kurtas, brass, tea…"
        aria-label="Search products"
        className="h-10 w-full rounded-full border border-line bg-background pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </form>
  );
}

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  // Close the mobile drawer if the window grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
    <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <button className="-ml-2 rounded-control p-2 lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu className="h-5 w-5" />
        </button>

        <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-control bg-primary text-sm text-white">V</span>
          Vibhavam
        </Link>

        <nav className="ml-6 hidden items-center gap-6 text-sm font-medium text-ink-muted lg:flex">
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'text-ink' : 'hover:text-ink')}>
            Shop all
          </NavLink>
          {categories.slice(0, 3).map((c) => (
            <Link key={c.id} to={`/products?category=${c.slug}`} className="hover:text-ink">
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden w-64 lg:block">
          <SearchBox />
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <Link to="/login" className="rounded-control p-2 hover:bg-ink/5" aria-label="Account">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/cart" className="relative rounded-control p-2 hover:bg-ink/5" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[11px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>

      {/* Mobile drawer: outside <header>, whose backdrop-blur would trap fixed positioning */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex h-dvh w-80 max-w-[85vw] flex-col gap-6 bg-surface p-5 shadow-soft lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Menu</span>
                <button className="rounded-control p-2" aria-label="Close menu" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SearchBox onDone={() => setOpen(false)} />
              <nav className="flex flex-col text-sm font-medium">
                <Link to="/products" onClick={() => setOpen(false)} className="rounded-control px-3 py-2.5 hover:bg-background">
                  Shop all
                </Link>
                {categories.map((c) => (
                  <Link key={c.id} to={`/products?category=${c.slug}`} onClick={() => setOpen(false)}
                    className="rounded-control px-3 py-2.5 text-ink-muted hover:bg-background hover:text-ink">
                    {c.name}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
