import { ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';
import Price from '../../../components/Price';
import ProductImage from '../../../components/ProductImage';
import QuantityStepper from '../../../components/QuantityStepper';
import { formatMoney } from '../../../lib/money';
import { useCart } from '../cart/CartContext';
import OrderSummary from '../components/OrderSummary';

export default function CartPage() {
  const { items, subtotal, setQuantity, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-page pt-10">
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" />}
          title="Your cart is empty"
          text="Browse wedding cards, return gifts and more."
          action={<Button to="/shop">Start shopping</Button>}
        />
      </div>
    );
  }

  return (
    <div className="container-page pt-6 sm:pt-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Your cart</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <ul className="card divide-y divide-line">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4 p-4">
              <Link to={`/product/${product.slug}`} className="w-20 shrink-0 sm:w-24">
                <ProductImage categoryId={product.category_id} className="rounded-control" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex justify-between gap-3">
                  <Link to={`/product/${product.slug}`} className="text-sm font-medium hover:underline">{product.name}</Link>
                  <button onClick={() => remove(product.id)} className="text-ink-muted hover:text-primary" aria-label={`Remove ${product.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <Price price={product.price} mrp={product.mrp} />
                <div className="mt-auto flex items-center justify-between gap-3">
                  <QuantityStepper value={quantity} max={product.stock} onChange={(n) => setQuantity(product.id, n)} />
                  <span className="text-sm font-semibold">{formatMoney(product.price * quantity)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <OrderSummary subtotal={subtotal}>
          <Button to="/checkout" className="w-full">Checkout</Button>
          <Link to="/shop" className="block text-center text-sm text-ink-muted hover:text-ink">Continue shopping</Link>
        </OrderSummary>
      </div>
    </div>
  );
}
