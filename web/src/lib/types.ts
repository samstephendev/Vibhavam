// Shapes match the future MySQL tables. Money is in paise (integer).

export type CurrencyCode = 'INR';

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

// ---- Event services ----

export type ServiceGroup = 'weddings' | 'corporate' | 'celebrations';

export interface EventService {
  id: number;
  vendor_id: number;
  group: ServiceGroup;
  name: string;
  slug: string;
  summary: string; // one line for cards
  description: string;
  highlights: string[]; // what is included
  starting_price: number; // paise
  currency: CurrencyCode;
  is_active: boolean;
  image?: string; // photo URL; a placeholder shows until one is added
}

// ---- Event bookings ----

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
  vendor_earning: number | null; // paise, quote minus platform fee (Phase 2)
  platform_fee: number | null; // paise, 0 in Phase 1
  admin_notes: string;
  created_at: string;
}

// ---- Portfolio ----

export type PortfolioCategory = 'corporate' | 'government' | 'education' | 'community';

export interface PastEvent {
  id: number;
  category: PortfolioCategory;
  title: string;
  kind: string; // e.g. Conference, Inauguration
  place: string;
  note?: string;
  image?: string; // photo URL; a placeholder shows until one is added
}

export interface StoreSettings {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  accept_bookings: boolean;
}
