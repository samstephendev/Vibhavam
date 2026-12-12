import { CheckCircle2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import Button from '../../../components/Button';
import { formatMoney } from '../../../lib/money';
import type { MockOrder } from '../../../lib/types';

function readOrder(orderNumber: string): MockOrder | null {
  try {
    const o = JSON.parse(sessionStorage.getItem('vaibhavam.lastOrder') ?? 'null');
    return o?.order_number === orderNumber ? o : null;
  } catch {
    return null;
  }
}

export default function OrderConfirmedPage() {
  const { orderNumber = '' } = useParams();
  const order = readOrder(orderNumber);

  return (
    <div className="container-page flex justify-center pt-10 sm:pt-16">
      <div className="card w-full max-w-lg p-6 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" strokeWidth={1.5} />
        <h1 className="mt-4 text-2xl font-bold">Thank you for your order</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Order <span className="font-semibold text-ink">#{orderNumber}</span> is confirmed. We will call you to confirm delivery.
        </p>
        {order && (
          <dl className="mt-6 space-y-2 rounded-control bg-background p-4 text-left text-sm">
            <div className="flex justify-between"><dt className="text-ink-muted">Items</dt><dd>{order.item_count}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Total paid</dt><dd className="font-semibold">{formatMoney(order.total)}</dd></div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Deliver to</dt>
              <dd className="text-right">{order.address.full_name}, {order.address.city} {order.address.pincode}</dd>
            </div>
          </dl>
        )}
        <Button to="/shop" className="mt-8">Continue shopping</Button>
      </div>
    </div>
  );
}
