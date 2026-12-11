import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, FileQuestion } from 'lucide-react';
import { getMockOrder } from '../data/orders';
import { formatMoney } from '../../../lib/money';
import { buttonClass } from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';

export default function OrderConfirmationPage() {
  const { orderNumber = '' } = useParams();
  const order = getMockOrder(orderNumber);

  if (!order) {
    return (
      <EmptyState icon={FileQuestion} title="Order not found" text="We couldn't find that order on this device."
        action={<Link to="/" className={buttonClass()}>Go home</Link>} />
    );
  }

  const a = order.shipping_address;

  return (
    <div className="mx-auto max-w-2xl">
      <motion.div className="text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </motion.div>
        <h1 className="mt-5 text-2xl font-bold sm:text-3xl">Thank you, {a.full_name.split(' ')[0]}!</h1>
        <p className="mt-2 text-ink-muted">Your order is confirmed and payment received.</p>
        <p className="mt-1 text-sm">Order number <span className="font-semibold">{order.order_number}</span></p>
      </motion.div>

      <div className="mt-10 space-y-4">
        <section className="rounded-card border border-line bg-surface p-5">
          <h2 className="text-sm font-semibold">Items</h2>
          <ul className="mt-3 divide-y divide-line text-sm">
            {order.items.map((i) => (
              <li key={i.product_id} className="flex justify-between gap-3 py-2.5">
                <span>{i.name} <span className="text-ink-muted">× {i.quantity}</span></span>
                <span className="shrink-0">{formatMoney(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-sm">
            <div className="flex justify-between"><dt className="text-ink-muted">Shipping</dt><dd>{order.shipping_fee === 0 ? 'Free' : formatMoney(order.shipping_fee)}</dd></div>
            <div className="flex justify-between font-semibold"><dt>Total paid</dt><dd>{formatMoney(order.total)}</dd></div>
          </dl>
        </section>

        <section className="rounded-card border border-line bg-surface p-5 text-sm">
          <h2 className="font-semibold">Delivering to</h2>
          <p className="mt-2 text-ink-muted">
            {a.full_name}, {a.phone}<br />
            {a.line1}{a.line2 && `, ${a.line2}`}<br />
            {a.city}, {a.state} {a.pincode}
          </p>
        </section>
      </div>

      <div className="mt-8 flex justify-center">
        <Link to="/products" className={buttonClass('primary', 'lg')}>Continue shopping</Link>
      </div>
    </div>
  );
}
