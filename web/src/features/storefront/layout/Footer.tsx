import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { store } from '../data/store';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <img src="/images/vaibhavam-logo.png" alt="Vaibhavam event architects" className="h-10 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-ink-muted">
            Wedding and event essentials from the team that has planned celebrations across Madurai since 2005.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Shop</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/shop?category=${c.slug}`} className="hover:text-ink">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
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
