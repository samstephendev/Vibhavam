// Shapes mirror the planned MySQL schema and API JSON (snake_case).
// Money is always an integer in the smallest unit (paise for INR).

export type Currency = 'INR';
export type UserRole = 'customer' | 'vendor' | 'admin';

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface Vendor {
  id: number;
  name: string;
  slug: string;
  commission_percent: number; // Phase 2. 0 for the store owner.
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  vendor_id: number;
  category_id: number;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  price: number; // paise
  mrp: number; // paise, original price before discount
  currency: Currency;
  stock: number;
  rating: number;
  review_count: number;
  tone: string; // mock only: placeholder image colour until real images exist
  is_featured: boolean;
  created_at: string;
}

export interface Address {
  full_name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderItem {
  product_id: number;
  vendor_id: number;
  name: string;
  quantity: number;
  price: number; // unit price, paise
  vendor_earning: number; // paise
  platform_fee: number; // paise
  status: OrderStatus; // per-vendor fulfillment status
}

export interface Order {
  id: number;
  order_number: string;
  currency: Currency;
  status: OrderStatus;
  subtotal: number;
  shipping_fee: number;
  total: number;
  shipping_address: Address;
  items: OrderItem[];
  created_at: string;
}

// Every API response will use this shape.
export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}
