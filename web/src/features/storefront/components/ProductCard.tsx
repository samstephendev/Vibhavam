import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '../../../lib/types';
import ProductImage from '../../../components/ProductImage';
import Price from '../../../components/Price';
import Rating from '../../../components/Rating';
import Skeleton from '../../../components/Skeleton';

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock === 0;
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link
        to={`/products/${product.slug}`}
        className="group block overflow-hidden rounded-card border border-line bg-surface shadow-soft"
      >
        <div className="relative">
          <ProductImage tone={product.tone} name={product.name} className="aspect-square" />
          {soldOut && (
            <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-medium text-white">
              Sold out
            </span>
          )}
        </div>
        <div className="space-y-1.5 p-4">
          <h3 className="line-clamp-1 text-sm font-medium group-hover:text-primary">{product.name}</h3>
          <Rating value={product.rating} count={product.review_count} />
          <Price price={product.price} mrp={product.mrp} />
        </div>
      </Link>
    </motion.div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      <Skeleton className="aspect-square rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function ProductGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{children}</div>;
}
