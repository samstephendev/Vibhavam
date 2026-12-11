import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { FREE_SHIPPING_FROM, useCart } from '../cart/CartContext';
import { formatMoney } from '../../../lib/money';
import ProductImage from '../../../components/ProductImage';
import QuantityStepper from '../../../components/QuantityStepper';
import EmptyState from '../../../components/EmptyState';
import { buttonClass } from '../../../components/Button';
import OrderSummary from '../components/OrderSummary';

export default function CartPage() {
  const { lines, count, subtotal, shippingFee, total, setQuantity, remove } = useCart();

  if (lines.length === 0) {
    return (
      <EmptyState icon={ShoppingCart} title="Your cart is empty" text="Add a few things you love and they will show up here."
        action={<Link to="/products" className={buttonClass()}>Start shopping</Link>} />
    );
  }

  const toFree = FREE_SHIPPING_FROM - subtotal;

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">Cart <span className="text-ink-muted">({count})</span></h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          {toFree > 0 && (
            <p className="rounded-control bg-secondary-soft px-4 py-3 text-sm">
              Add <span className="font-semibold">{formatMoney(toFree)}</span> more for free shipping.
            </p>
          )}
          <AnimatePresence initial={false}>
            {lines.map(({ product, quantity }) => (
              <motion.div
                key={product.id}
                layout
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-4 rounded-card border border-line bg-surface p-3 sm:p-4"
              >
                <Link to={`/products/${product.slug}`} className="shrink-0">
                  <ProductImage tone={product.tone} name="" className="h-24 w-24 rounded-control sm:h-28 sm:w-28" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/products/${product.slug}`} className="line-clamp-2 text-sm font-medium hover:text-primary">
                      {product.name}
                    </Link>
                    <button onClick={() => remove(product.id)} aria-label={`Remove ${product.name}`}
                      className="rounded-control p-1.5 text-ink-muted hover:bg-background hover:text-danger">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-ink-muted">{formatMoney(product.price)} each</p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <QuantityStepper value={quantity} max={product.stock} onChange={(q) => setQuantity(product.id, q)} />
                    <span className="font-semibold">{formatMoney(product.price * quantity)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderSummary subtotal={subtotal} shippingFee={shippingFee} total={total}>
            <Link to="/checkout" className={buttonClass('primary', 'lg', true)}>Proceed to checkout</Link>
            <Link to="/products" className="mt-3 block text-center text-sm font-medium text-primary hover:underline">
              Continue shopping
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
