import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Loader2, Lock, ShieldCheck } from 'lucide-react';
import type { Address } from '../../../lib/types';
import { useCart } from '../cart/CartContext';
import { createMockOrder } from '../data/orders';
import { formatMoney } from '../../../lib/money';
import Field from '../../../components/Field';
import Button from '../../../components/Button';
import OrderSummary from '../components/OrderSummary';

const empty: Address = { full_name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' };

// Digits only, room for a +91 prefix. normalizeMobile() drops the prefix.
function toMobile(value: string): string {
  return value.replace(/\D/g, '').slice(0, 12);
}

function normalizeMobile(digits: string): string {
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

function validate(a: Address): Partial<Record<keyof Address, string>> {
  const e: Partial<Record<keyof Address, string>> = {};
  if (a.full_name.trim().length < 2) e.full_name = 'Enter your full name';
  if (!/^[6-9]\d{9}$/.test(normalizeMobile(a.phone))) e.phone = 'Enter a 10-digit mobile number';
  if (a.line1.trim().length < 5) e.line1 = 'Enter your house and street';
  if (!a.city.trim()) e.city = 'Enter your city';
  if (!a.state.trim()) e.state = 'Enter your state';
  if (!/^\d{6}$/.test(a.pincode)) e.pincode = 'Enter a 6-digit PIN code';
  return e;
}

export default function CheckoutPage() {
  const { lines, subtotal, shippingFee, total, clear } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState<Address>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
  const [paying, setPaying] = useState(false);
  const payTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Leaving checkout mid-payment cancels the mock payment.
  useEffect(() => () => clearTimeout(payTimer.current), []);

  if (lines.length === 0 && !paying) return <Navigate to="/cart" replace />;

  const set = (key: keyof Address) => (e: ChangeEvent<HTMLInputElement>) =>
    setAddress({ ...address, [key]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(address);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Mock payment. Real flow: create Razorpay order on the PHP API, open
    // Razorpay Checkout, then the server verifies the signature before marking paid.
    setPaying(true);
    payTimer.current = setTimeout(() => {
      const order = createMockOrder(lines, { ...address, phone: normalizeMobile(address.phone) }, subtotal, shippingFee);
      clear();
      navigate(`/order-confirmation/${order.order_number}`, { replace: true });
    }, 1200);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold sm:text-3xl">Checkout</h1>

      <form onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <fieldset disabled={paying} className="min-w-0 space-y-6">
          <section className="rounded-card border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-base font-semibold">Shipping address</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="full_name" autoComplete="name" value={address.full_name} onChange={set('full_name')} error={errors.full_name} />
              <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national"
                value={address.phone} onChange={(e) => setAddress({ ...address, phone: toMobile(e.target.value) })} error={errors.phone} />
              <Field label="House no., building, street" name="line1" autoComplete="address-line1" className="sm:col-span-2"
                value={address.line1} onChange={set('line1')} error={errors.line1} />
              <Field label="Area, landmark (optional)" name="line2" autoComplete="address-line2" className="sm:col-span-2"
                value={address.line2} onChange={set('line2')} />
              <Field label="City" name="city" autoComplete="address-level2" value={address.city} onChange={set('city')} error={errors.city} />
              <Field label="State" name="state" autoComplete="address-level1" value={address.state} onChange={set('state')} error={errors.state} />
              <Field label="PIN code" name="pincode" inputMode="numeric" autoComplete="postal-code"
                value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} error={errors.pincode} />
            </div>
          </section>

          <section className="rounded-card border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-base font-semibold">Payment</h2>
            <label className="mt-4 flex items-start gap-3 rounded-control border border-primary bg-primary-soft/40 p-4">
              <input type="radio" checked readOnly className="mt-1 accent-primary" />
              <span>
                <span className="block text-sm font-medium">Pay online with Razorpay</span>
                <span className="block text-xs text-ink-muted">UPI, debit and credit cards, netbanking, wallets</span>
              </span>
            </label>
            <p className="mt-3 flex items-center gap-2 text-xs text-ink-muted">
              <ShieldCheck className="h-4 w-4 text-success" /> Payments are verified on our server before your order is confirmed.
            </p>
          </section>
        </fieldset>

        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <OrderSummary subtotal={subtotal} shippingFee={shippingFee} total={total}>
            <ul className="mb-5 space-y-2 border-b border-line pb-5 text-sm">
              {lines.map(({ product, quantity }) => (
                <li key={product.id} className="flex justify-between gap-3">
                  <span className="line-clamp-1 text-ink-muted">{product.name} × {quantity}</span>
                  <span className="shrink-0">{formatMoney(product.price * quantity)}</span>
                </li>
              ))}
            </ul>
            <Button type="submit" size="lg" full disabled={paying}>
              {paying ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</> : <><Lock className="h-4 w-4" /> Pay {formatMoney(total)}</>}
            </Button>
          </OrderSummary>
          <Link to="/cart" className="block text-center text-sm font-medium text-primary hover:underline">Back to cart</Link>
        </div>
      </form>
    </div>
  );
}
