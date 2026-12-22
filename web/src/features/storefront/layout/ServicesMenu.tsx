import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { serviceGroups } from '../../../lib/mock/services';
import { useServices } from '../../../lib/mock/useMockData';
import ServiceIcon from '../components/ServiceIcon';

/** Desktop "Services" dropdown, grouped like the services page. Opens on hover or click. */
export default function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const [services] = useServices();
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const active = pathname.startsWith('/services');

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      // Close when keyboard focus leaves the menu.
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node | null) && setOpen(false)}
    >
      <button
        type="button"
        // Opens on click too (hover already opened it on desktop); Escape or clicking outside closes it.
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${active ? 'text-primary' : 'text-ink-muted hover:text-ink'}`}
      >
        Services <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-40 pt-2">
          <div className="card grid w-[720px] grid-cols-3 gap-6 p-6 shadow-soft">
            {serviceGroups.map((g) => (
              <div key={g.key}>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{g.label}</p>
                <ul className="mt-3 space-y-1">
                  {services.filter((s) => s.is_active && s.group === g.key).map((s) => (
                    <li key={s.id}>
                      <Link to={`/services/${s.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-control px-2 py-1.5 text-sm hover:bg-secondary-soft hover:text-primary">
                        <ServiceIcon slug={s.slug} className="h-4 w-4 shrink-0 text-primary" />
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link to="/services" onClick={() => setOpen(false)} className="col-span-3 border-t border-line pt-4 text-sm font-semibold text-primary hover:underline">
              View all services
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
