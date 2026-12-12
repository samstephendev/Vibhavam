import { products } from '../../features/storefront/data/products';
import type { Order, OrderStatus } from '../types';

// [customer, user_id, city, date, status, [product_id, qty][]]
type Seed = [string, number, string, string, OrderStatus, [number, number][]];

const seeds: Seed[] = [
  ['Priya Raman', 3, 'Madurai', '2026-12-12', 'paid', [[1, 300], [4, 50]]],
  ['Karthik Sundaram', 4, 'Madurai', '2026-12-11', 'packed', [[10, 4], [12, 2]]],
  ['Meena Lakshmi', 5, 'Dindigul', '2026-12-10', 'shipped', [[13, 1], [14, 2]]],
  ['Priya Raman', 3, 'Madurai', '2026-12-07', 'delivered', [[7, 3]]],
  ['Arun Prakash', 6, 'Sivakasi', '2026-12-05', 'cancelled', [[15, 2]]],
  ['Karthik Sundaram', 4, 'Madurai', '2026-12-02', 'delivered', [[2, 150], [5, 40]]],
  ['Meena Lakshmi', 5, 'Theni', '2026-11-26', 'refunded', [[8, 1]]],
  ['Priya Raman', 3, 'Madurai', '2026-11-18', 'delivered', [[11, 1], [9, 4]]],
  ['Karthik Sundaram', 4, 'Madurai', '2026-12-12', 'pending', [[3, 80]]],
];

export const mockOrders: Order[] = seeds.map(([customer_name, user_id, city, created_at, status, lines], i) => {
  const id = i + 1;
  const items = lines.map(([product_id, quantity], j) => {
    const p = products.find((x) => x.id === product_id)!;
    const total = p.price * quantity;
    return {
      id: id * 10 + j,
      order_id: id,
      product_id,
      vendor_id: p.vendor_id,
      name: p.name,
      quantity,
      price: p.price,
      vendor_earning: total, // commission is 0% in Phase 1
      platform_fee: 0,
      status,
    };
  });
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const shipping = subtotal >= 99900 ? 0 : 7900;
  return {
    id,
    order_number: `VA${(10240 - i).toString()}`,
    user_id,
    customer_name,
    currency: 'INR',
    subtotal,
    shipping,
    total: subtotal + shipping,
    status,
    city,
    created_at,
    items,
  };
});

export const ORDERS_KEY = 'vaibhavam.orders';
