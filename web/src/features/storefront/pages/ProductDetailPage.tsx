import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ChevronRight, PackageX, RotateCcw, ShoppingCart, Store, Truck } from 'lucide-react';
import { getProductBySlug, products } from '../data/products';
import { getCategory } from '../data/categories';
import { vendors } from '../data/vendors';
import { useCart } from '../cart/CartContext';
import ProductImage from '../../../components/ProductImage';
import Price from '../../../components/Price';
import Rating from '../../../components/Rating';
import QuantityStepper from '../../../components/QuantityStepper';
import Button, { buttonClass } from '../../../components/Button';
import Skeleton from '../../../components/Skeleton';
import EmptyState from '../../../components/EmptyState';
import ProductCard, { ProductGrid } from '../components/ProductCard';
import { useFakeLoading } from '../../../lib/useFakeLoading';

function DetailSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Skeleton className="aspect-square rounded-card" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

// Keyed by slug so quantity resets when moving to another product.
export default function ProductDetailPage() {
  const { slug = '' } = useParams();
  return <ProductDetail key={slug} slug={slug} />;
}

function ProductDetail({ slug }: { slug: string }) {
  const loading = useFakeLoading(400, slug);
  const product = getProductBySlug(slug);
  const { add } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(addedTimer.current), []);

  if (loading) return <DetailSkeleton />;
  if (!product) {
    return (
      <EmptyState icon={PackageX} title="Product not found" text="It may have been removed or the link is wrong."
        action={<Link to="/products" className={buttonClass()}>Browse products</Link>} />
    );
  }

  const category = getCategory(product.category_id);
  const vendor = vendors.find((v) => v.id === product.vendor_id);
  const soldOut = product.stock === 0;
  const related = products.filter((p) => p.category_id === product.category_id && p.id !== product.id).slice(0, 4);

  const addToCart = () => {
    add(product.id, qty);
    setAdded(true);
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="space-y-16">
      <nav className="flex items-center gap-1 text-xs text-ink-muted">
        <Link to="/" className="hover:text-ink">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to={`/products?category=${category?.slug ?? ''}`} className="hover:text-ink">{category?.name}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="truncate text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
          <ProductImage tone={product.tone} name={product.name} className="aspect-square rounded-card border border-line" />
        </motion.div>

        <div>
          <p className="text-sm font-medium text-primary">{category?.name}</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{product.name}</h1>
          <div className="mt-2"><Rating value={product.rating} count={product.review_count} /></div>
          <div className="mt-5"><Price price={product.price} mrp={product.mrp} large /></div>
          <p className="mt-1 text-xs text-ink-muted">Inclusive of all taxes</p>

          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{product.description}</p>

          <p className={`mt-6 text-sm font-medium ${soldOut ? 'text-danger' : product.stock <= 5 ? 'text-secondary' : 'text-success'}`}>
            {soldOut ? 'Out of stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In stock'}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {!soldOut && <QuantityStepper value={qty} max={product.stock} onChange={setQty} />}
            <Button size="lg" className="flex-1" disabled={soldOut} onClick={addToCart}>
              {added ? <><Check className="h-4 w-4" /> Added</> : <><ShoppingCart className="h-4 w-4" /> Add to cart</>}
            </Button>
          </div>
          {!soldOut && (
            <Button variant="secondary" size="lg" full className="mt-3" onClick={() => { add(product.id, qty); navigate('/cart'); }}>
              Buy now
            </Button>
          )}

          <ul className="mt-8 space-y-3 rounded-card border border-line bg-surface p-5 text-sm">
            <li className="flex items-center gap-3"><Store className="h-4 w-4 text-ink-muted" /> Sold by <span className="font-medium">{vendor?.name}</span></li>
            <li className="flex items-center gap-3"><Truck className="h-4 w-4 text-ink-muted" /> Free delivery on orders over ₹999</li>
            <li className="flex items-center gap-3"><RotateCcw className="h-4 w-4 text-ink-muted" /> 7-day easy returns</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="mb-5 text-xl font-semibold">You may also like</h2>
          <ProductGrid>{related.map((p) => <ProductCard key={p.id} product={p} />)}</ProductGrid>
        </section>
      )}
    </div>
  );
}
