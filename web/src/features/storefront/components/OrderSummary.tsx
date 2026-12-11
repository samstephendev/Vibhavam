import type { ReactNode } from 'react';
import { formatMoney } from '../../../lib/money';

interface Props {
  subtotal: number;
  shippingFee: number;
  total: number;
  children?: ReactNode;
}

export default function OrderSummary({ subtotal, shippingFee, total, children }: Props) {
  return (
    <div className="rounded-card border border-line bg-surface p-5 shadow-soft">
      <h2 className="text-base font-semibold">Order summary</h2>
      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex justify-between"><dt className="text-ink-muted">Subtotal</dt><dd>{formatMoney(subtotal)}</dd></div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Shipping</dt>
          <dd className={shippingFee === 0 ? 'font-medium text-success' : ''}>{shippingFee === 0 ? 'Free' : formatMoney(shippingFee)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
          <dt>Total</dt><dd>{formatMoney(total)}</dd>
        </div>
      </dl>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
