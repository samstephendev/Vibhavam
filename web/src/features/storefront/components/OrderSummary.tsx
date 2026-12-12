import type { ReactNode } from 'react';
import { FREE_SHIPPING_FROM, formatMoney, shippingFor } from '../../../lib/money';

export default function OrderSummary({ subtotal, children }: { subtotal: number; children?: ReactNode }) {
  const shipping = shippingFor(subtotal);
  const row = 'flex justify-between text-sm';
  return (
    <aside className="card h-fit space-y-3 p-5 lg:sticky lg:top-28">
      <h2 className="font-semibold">Order summary</h2>
      <div className={row}><span className="text-ink-muted">Subtotal</span><span>{formatMoney(subtotal)}</span></div>
      <div className={row}>
        <span className="text-ink-muted">Delivery</span>
        <span>{shipping === 0 ? 'Free' : formatMoney(shipping)}</span>
      </div>
      {shipping > 0 && (
        <p className="rounded-control bg-primary-soft px-3 py-2 text-xs text-primary">
          Add {formatMoney(FREE_SHIPPING_FROM - subtotal)} more for free delivery.
        </p>
      )}
      <div className="flex justify-between border-t border-line pt-3 font-semibold">
        <span>Total</span><span>{formatMoney(subtotal + shipping)}</span>
      </div>
      {children}
    </aside>
  );
}
