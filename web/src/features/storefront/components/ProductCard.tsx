import { Link } from 'react-router-dom';
import Price from '../../../components/Price';
import ProductImage from '../../../components/ProductImage';
import Skeleton from '../../../components/Skeleton';
import type { Product } from '../../../lib/types';

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock === 0;
  return (
    <Link to={`/product/${product.slug}`} className="group card overflow-hidden transition hover:shadow-soft">
      <div className="relative">
        <ProductImage categoryId={product.category_id} className="transition group-hover:scale-[1.02]" />
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-white">Sold out</span>
        )}
      </div>
      <div className="space-y-1 p-3 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug">{product.name}</h3>
        <Price price={product.price} mrp={product.mrp} />
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton className="aspect-square rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    </div>
  );
}

export function ProductGrid({ products, loading, skeletons = 8 }: { products: Product[]; loading: boolean; skeletons?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {loading
        ? Array.from({ length: skeletons }, (_, i) => <ProductCardSkeleton key={i} />)
        : products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
