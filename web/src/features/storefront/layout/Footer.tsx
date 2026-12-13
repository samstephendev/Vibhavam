import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../../components/Logo';
import { useServices } from '../../../lib/mock/useMockData';
import { serviceAreas } from '../../../lib/mock/pastEvents';
import { store } from '../data/store';

const links = [
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/book', label: 'Book an event' },
];

const YEAR = new Date().getFullYear();

export default function Footer() {
  const [services] = useServices();
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="h-10 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-ink-muted">
            Weddings, conferences, exhibitions and celebrations, planned and run by the Madurai team behind them since 2005.
          </p>
          <p className="mt-4 text-xs text-ink-muted">We work across {serviceAreas.join(', ')} and beyond.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            {links.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-ink">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Services</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            {services.filter((s) => s.is_active).slice(0, 6).map((s) => (
              <li key={s.id}><Link to={`/services/${s.slug}`} className="hover:text-ink">{s.name}</Link></li>
            ))}
            <li><Link to="/services" className="font-medium text-primary hover:underline">All services</Link></li>
          </ul>
        </div>
        <div className="sm:col-span-2">
          <h3 className="text-sm font-semibold">Contact</h3>
          <ul className="mt-3 space-y-3 text-sm text-ink-muted">
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" />{store.phones.join(' · ')}</li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" /><span className="break-all">{store.email}</span></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{store.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-ink-muted">
        © {YEAR} Vaibhavam Event Architects · A product of Yes Yes Media
      </div>
    </footer>
  );
}
