import type { Address, Order } from '../../../lib/types';
import type { CartLineWithProduct } from '../cart/CartContext';
import { vendors } from './vendors';

// Mock only: builds an order the way the PHP API will, split per vendor.
const KEY = 'vibhavam.orders';

export function createMockOrder(
  lines: CartLineWithProduct[],
  address: Address,
  subtotal: number,
  shippingFee: number,
): Order {
  const items = lines.map((l) => {
    const vendor = vendors.find((v) => v.id === l.product.vendor_id);
    const lineTotal = l.product.price * l.quantity;
    const platform_fee = Math.round((lineTotal * (vendor?.commission_percent ?? 0)) / 100);
    return {
      product_id: l.product.id,
      vendor_id: l.product.vendor_id,
      name: l.product.name,
      quantity: l.quantity,
      price: l.product.price,
      vendor_earning: lineTotal - platform_fee,
      platform_fee,
      status: 'paid' as const,
    };
  });

  const order: Order = {
    id: Date.now(),
    order_number: `VB${Date.now().toString().slice(-8)}`,
    currency: 'INR',
    status: 'paid',
    subtotal,
    shipping_fee: shippingFee,
    total: subtotal + shippingFee,
    shipping_address: address,
    items,
    created_at: new Date().toISOString(),
  };

  const all = JSON.parse(sessionStorage.getItem(KEY) ?? '[]') as Order[];
  sessionStorage.setItem(KEY, JSON.stringify([order, ...all]));
  return order;
}

export function getMockOrder(orderNumber: string): Order | undefined {
  const all = JSON.parse(sessionStorage.getItem(KEY) ?? '[]') as Order[];
  return all.find((o) => o.order_number === orderNumber);
}
