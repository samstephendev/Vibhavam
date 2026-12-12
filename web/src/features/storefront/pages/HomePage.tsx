import { ArrowRight, Flower2, Gift, Lamp, Mail, Package, Phone, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import { useMockLoading } from '../../../lib/useMockLoading';
import { ProductGrid } from '../components/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { eventServices } from '../../../lib/mock/services';
import { store } from '../data/store';

const categoryIcons = [Mail, Gift, Package, Flower2, Sparkles, Lamp];

export default function HomePage() {
  const loading = useMockLoading();
  const featured = products.filter((p) => p.is_featured).slice(0, 4);

  return (
    <div className="container-page space-y-14 pt-4 sm:pt-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card bg-secondary">
        <img src="/images/hero-stage.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative max-w-xl px-6 py-14 text-white sm:px-10 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/80">Vaibhavam · Madurai</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">Everything for your celebration</h1>
          <p className="mt-4 text-sm text-white/85 sm:text-base">
            Wedding cards, return gifts, fresh garlands and décor, put together by the event architects behind hundreds of
            weddings since 2005.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/shop">Shop now <ArrowRight className="h-4 w-4" /></Button>
            <Button to="/shop?category=return-gifts" variant="outline" className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20">
              Return gifts
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-xl font-bold sm:text-2xl">Shop by category</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => {
            const Icon = categoryIcons[i];
            return (
              <Link key={c.id} to={`/shop?category=${c.slug}`} className="card flex flex-col items-center gap-3 p-5 text-center transition hover:border-primary hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <span className="text-sm font-medium">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section>
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-bold sm:text-2xl">Popular picks</h2>
          <Link to="/shop" className="text-sm font-semibold text-primary hover:underline">View all</Link>
        </div>
        <div className="mt-5">
          <ProductGrid products={featured} loading={loading} skeletons={4} />
        </div>
      </section>

      {/* Event services band */}
      <section className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">Planning the whole event?</h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            Our team designs and runs weddings, conferences and celebrations end to end. Send a booking request or call us and we will plan it with you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/book">Book an event <ArrowRight className="h-4 w-4" /></Button>
            <a href={`tel:+91${store.phones[0].replace(/\D/g, '').slice(-10)}`} className="inline-flex h-11 items-center gap-2 rounded-control border border-line px-5 text-sm font-semibold hover:border-ink">
              <Phone className="h-4 w-4" /> Call {store.phones[0]}
            </a>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {eventServices.map((s) => (
            <li key={s.id}>
              <Link to={`/book?service=${s.slug}`} className="flex items-center gap-2 rounded-control bg-background px-3 py-3 text-sm transition hover:text-primary">
                <span className="h-2 w-2 shrink-0 rotate-45 bg-primary" aria-hidden />
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
