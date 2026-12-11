import { Link } from 'react-router-dom';
import { categories } from '../data/categories';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold">Vibhavam</p>
          <p className="mt-2 max-w-xs text-sm text-ink-muted">
            Handpicked crafts, textiles and everyday goods from Indian makers.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Shop</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/products?category=${c.slug}`} className="hover:text-ink">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Help</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted">
            <li>Free shipping over ₹999</li>
            <li>7-day easy returns</li>
            <li>Secure payments by Razorpay</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} Vibhavam. All prices in INR.
      </p>
    </footer>
  );
}
