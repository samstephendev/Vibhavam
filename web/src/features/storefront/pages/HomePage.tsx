import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { buttonClass } from '../../../components/Button';
import { categories } from '../data/categories';
import { products } from '../data/products';
import ProductCard, { ProductCardSkeleton, ProductGrid } from '../components/ProductCard';
import { useFakeLoading } from '../../../lib/useFakeLoading';

const categoryTones = ['#CCFBF1', '#FEF3C7', '#FCE7F3', '#FFEDD5', '#E0E7FF', '#DCFCE7'];

const perks = [
  { icon: Truck, title: 'Free shipping', text: 'On orders over ₹999' },
  { icon: RotateCcw, title: 'Easy returns', text: '7 days, no questions' },
  { icon: ShieldCheck, title: 'Secure checkout', text: 'UPI, cards and netbanking' },
];

export default function HomePage() {
  const loading = useFakeLoading();
  const featured = products.filter((p) => p.is_featured);

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card bg-primary px-6 py-14 text-white sm:px-12 sm:py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 right-24 h-64 w-64 rounded-full bg-secondary/30" />
        <motion.div
          className="relative max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium uppercase tracking-widest text-white/70">Winter edit 2026</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">Made by hand. Made to last.</h1>
          <p className="mt-4 text-white/80 sm:text-lg">
            Handloom textiles, brass and pottery, sourced straight from artisans across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className={`${buttonClass('secondary', 'lg')} border-transparent`}>
              Shop now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/products?category=handicrafts" className={`${buttonClass('ghost', 'lg')} text-white hover:bg-white/10`}>
              Explore handicrafts
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-xl font-semibold sm:text-2xl">Shop by category</h2>
        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to={`/products?category=${c.slug}`}
              className="flex aspect-square flex-col items-center justify-center rounded-card border border-line p-2 text-center text-xs font-medium transition hover:-translate-y-1 hover:shadow-soft sm:text-sm"
              style={{ background: categoryTones[i % categoryTones.length] }}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section>
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold sm:text-2xl">Featured picks</h2>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">View all</Link>
        </div>
        <div className="mt-5">
          <ProductGrid>
            {loading
              ? Array.from({ length: 4 }, (_, i) => <ProductCardSkeleton key={i} />)
              : featured.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
          </ProductGrid>
        </div>
      </section>

      {/* Perks */}
      <section className="grid gap-4 sm:grid-cols-3">
        {perks.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4 rounded-card border border-line bg-surface p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-sm text-ink-muted">{text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
