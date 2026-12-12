import { Lock } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import { shippingFor } from '../../../lib/money';
import type { Address, MockOrder } from '../../../lib/types';
import { useCart } from '../cart/CartContext';
import OrderSummary from '../components/OrderSummary';

const empty: Address = { full_name: '', phone: '', line1: '', city: 'Madurai', state: 'Tamil Nadu', pincode: '' };

/** Keep the last 10 digits of an Indian mobile ("+91 98765 43210" -> "9876543210"). */
function normalizePhone(v: string): string {
  const d = v.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) return d.slice(2);
  if (d.length === 11 && d.startsWith('0')) return d.slice(1);
  return d;
}

function validate(a: Address): Partial<Record<keyof Address, string>> {
  const e: Partial<Record<keyof Address, string>> = {};
  if (a.full_name.trim().length < 2) e.full_name = 'Enter your name';
  if (!/^[6-9]\d{9}$/.test(normalizePhone(a.phone))) e.phone = 'Enter a 10-digit mobile number';
  if (a.line1.trim().length < 5) e.line1 = 'Enter your full address';
  if (!a.city.trim()) e.city = 'Enter your city';
  if (!a.state.trim()) e.state = 'Enter your state';
  if (!/^[1-9]\d{5}$/.test(a.pincode.trim())) e.pincode = 'Enter a 6-digit PIN code';
  return e;
}

export default function CheckoutPage() {
  const { items, count, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<Address>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
  const [paying, setPaying] = useState(false);

  if (items.length === 0 && !paying) return <Navigate to="/cart" replace />;

  const set = (k: keyof Address) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    // Mock payment. Real Razorpay with server-side verification comes in the payments step.
    setPaying(true);
    setTimeout(() => {
      const shipping = shippingFor(subtotal);
      const order: MockOrder = {
        order_number: `VBH${Date.now().toString().slice(-6)}`,
        currency: 'INR',
        subtotal,
        shipping,
        total: subtotal + shipping,
        item_count: count,
        address: { ...form, phone: normalizePhone(form.phone) },
        created_at: new Date().toISOString(),
      };
      try {
        sessionStorage.setItem('vaibhavam.lastOrder', JSON.stringify(order));
      } catch {
        // Storage full or blocked: the confirmation page still shows the order number.
      }
      clear();
      navigate(`/order/${order.order_number}`, { replace: true });
    }, 900);
  }

  return (
    <div className="container-page pt-6 sm:pt-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Checkout</h1>
      <form onSubmit={submit} noValidate className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="card p-5 sm:p-6">
          <h2 className="font-semibold">Delivery address</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="full_name" autoComplete="name" value={form.full_name} onChange={set('full_name')} error={errors.full_name} />
            <Field label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} />
            <Field label="Address" name="line1" autoComplete="street-address" placeholder="House no., street, area" value={form.line1} onChange={set('line1')} error={errors.line1} className="sm:col-span-2" />
            <Field label="City" name="city" autoComplete="address-level2" value={form.city} onChange={set('city')} error={errors.city} />
            <Field label="PIN code" name="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={form.pincode} onChange={set('pincode')} error={errors.pincode} />
            <Field label="State" name="state" autoComplete="address-level1" value={form.state} onChange={set('state')} error={errors.state} />
          </div>
        </section>
        <OrderSummary subtotal={subtotal}>
          <Button type="submit" className="w-full" disabled={paying}>
            <Lock className="h-4 w-4" /> {paying ? 'Processing…' : 'Pay securely'}
          </Button>
          <p className="text-center text-xs text-ink-muted">UPI, cards and net banking via Razorpay</p>
        </OrderSummary>
      </form>
    </div>
  );
}
