// Shapes match the future MySQL tables. Money is in paise (integer).

export type CurrencyCode = 'INR';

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
  mrp: number; // paise
  currency: CurrencyCode;
  stock: number;
  is_featured: boolean;
}

export interface CartLine {
  product_id: number;
  quantity: number;
}

export interface Address {
  full_name: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
}

export interface MockOrder {
  order_number: string;
  currency: CurrencyCode;
  subtotal: number;
  shipping: number;
  total: number;
  item_count: number;
  address: Address;
  created_at: string;
}

// ---- Users and vendors ----

export type Role = 'customer' | 'vendor' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
  vendor_id: number | null; // set for vendor users
  is_active: boolean;
  created_at: string;
}

export interface Vendor {
  id: number;
  user_id: number;
  name: string;
  commission_percent: number; // Phase 2. Default 0.
  status: 'active' | 'pending' | 'suspended';
  created_at: string;
}

// ---- Orders (one order per checkout, items split by vendor) ----

export type OrderStatus = 'pending' | 'paid' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  vendor_id: number;
  name: string;
  quantity: number;
  price: number; // paise, per unit
  vendor_earning: number; // paise, line total minus platform fee
  platform_fee: number; // paise
  status: OrderStatus; // fulfillment status for this vendor's item
}

export interface Order {
  id: number;
  order_number: string;
  user_id: number;
  customer_name: string;
  currency: CurrencyCode;
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  city: string;
  created_at: string;
  items: OrderItem[];
}

// ---- Event bookings ----

export interface EventService {
  id: number;
  vendor_id: number;
  name: string;
  slug: string;
  description: string;
  starting_price: number; // paise
  currency: CurrencyCode;
}

export type BookingStatus = 'new' | 'contacted' | 'quoted' | 'confirmed' | 'completed' | 'cancelled';

export interface EventBooking {
  id: number;
  booking_number: string;
  user_id: number | null; // null when a guest sends the request
  vendor_id: number;
  service_id: number;
  event_type: string;
  event_date: string; // YYYY-MM-DD
  time_slot: 'morning' | 'evening' | 'full-day';
  venue: string;
  city: string;
  guests: number;
  budget: number; // paise, customer's estimate
  currency: CurrencyCode;
  contact_name: string;
  phone: string;
  email: string;
  notes: string;
  status: BookingStatus;
  quoted_amount: number | null; // paise
  admin_notes: string;
  created_at: string;
}

export interface StoreSettings {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  free_shipping_from: number; // paise
  shipping_fee: number; // paise
  accept_bookings: boolean;
}
