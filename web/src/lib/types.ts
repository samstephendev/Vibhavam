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
