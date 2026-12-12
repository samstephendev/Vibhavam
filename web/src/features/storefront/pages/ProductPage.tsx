import { Check, ChevronLeft, ShoppingBag, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../../../components/Button';
import Price from '../../../components/Price';
import ProductImage from '../../../components/ProductImage';
import QuantityStepper from '../../../components/QuantityStepper';
import Skeleton from '../../../components/Skeleton';
import { useMockLoading } from '../../../lib/useMockLoading';
import { useCart } from '../cart/CartContext';
import { ProductGrid } from '../components/ProductCard';
import { categoryById } from '../data/categories';
import { productBySlug, products } from '../data/products';
import NotFoundPage from './NotFoundPage';

export default function ProductPage() {
  const { slug = '' } = useParams();
  // key resets quantity and loading state when moving between products
  return <ProductView key={slug} slug={slug} />;
}

function ProductView({ slug }: { slug: string }) {
  const product = productBySlug(slug);
  const loading = useMockLoading();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <NotFoundPage />;

  const category = categoryById(product.category_id);
  const related = products.filter((p) => p.category_id === product.category_id && p.id !== product.id).slice(0, 4);
  const soldOut = product.stock === 0;

  function addToCart() {
    add(product!.id, qty);
    setAdded(true);
  }

  return (
    <div className="container-page pt-6 sm:pt-8">
      <Link to={`/shop?category=${category?.slug ?? ''}`} className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
        <ChevronLeft className="h-4 w-4" /> {category?.name ?? 'Shop'}
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2 lg:gap-12">
        {loading ? (
          <Skeleton className="aspect-square rounded-card" />
        ) : (
          <ProductImage categoryId={product.category_id} className="rounded-card" />
        )}

        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{product.name}</h1>
          <div className="mt-3"><Price price={product.price} mrp={product.mrp} large /></div>
          <p className="mt-1 text-xs text-ink-muted">Inclusive of all taxes</p>

          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{product.description}</p>

          <p className={`mt-6 text-sm font-medium ${soldOut ? 'text-primary' : product.stock <= 5 ? 'text-primary' : 'text-success'}`}>
            {soldOut ? 'Sold out' : product.stock <= 5 ? `Only ${product.stock} left` : 'In stock'}
          </p>

          {!soldOut && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <QuantityStepper value={qty} max={product.stock} onChange={(n) => { setQty(n); setAdded(false); }} />
              <Button onClick={addToCart} className="flex-1 sm:flex-none">
                {added ? <><Check className="h-4 w-4" /> Added</> : <><ShoppingBag className="h-4 w-4" /> Add to cart</>}
              </Button>
            </div>
          )}
          {added && (
            <Link to="/cart" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">Go to cart →</Link>
          )}

          <div className="mt-8 flex items-start gap-3 rounded-control bg-secondary-soft p-4 text-sm">
            <Truck className="mt-0.5 h-5 w-5 shrink-0" />
            <span>Free delivery above ₹999. Fresh flowers are delivered in Madurai only.</span>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-bold">You may also like</h2>
          <div className="mt-5"><ProductGrid products={related} loading={loading} skeletons={4} /></div>
        </section>
      )}
    </div>
  );
}
