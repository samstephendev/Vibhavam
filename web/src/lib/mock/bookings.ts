import type { BookingStatus, EventBooking } from '../types';

type Seed = [number, string, string, EventBooking['time_slot'], string, string, number, number, string, string, BookingStatus, number | null, string];

// [service_id, event_type, date, slot, venue, city, guests, budget ₹, name, phone, status, quote ₹, notes]
const seeds: Seed[] = [
  [1, 'Wedding', '2027-02-14', 'full-day', 'Madurai Residency Hall', 'Madurai', 800, 1200000, 'Priya Raman', '9876543210', 'quoted', 1150000, 'Traditional Tamil wedding, need nadaswaram too.'],
  [3, 'Engagement', '2027-01-10', 'evening', 'Hotel Fortune Pandiyan', 'Madurai', 250, 300000, 'Karthik Sundaram', '9840012345', 'confirmed', 280000, 'Pastel flowers, small stage.'],
  [5, 'Dealer meet', '2027-01-22', 'full-day', 'GRT Regency', 'Madurai', 150, 450000, 'Sundar Motors (Ravi)', '9443012345', 'contacted', null, 'Need LED wall and sound.'],
  [6, 'Birthday', '2026-12-28', 'evening', 'Home, Anna Nagar', 'Madurai', 60, 80000, 'Meena Lakshmi', '9123456780', 'new', null, 'First birthday, jungle theme.'],
  [2, 'Wedding', '2027-03-05', 'full-day', 'Temple City Convention Centre', 'Madurai', 1200, 2500000, 'Deepa & Vignesh', '9791122334', 'new', null, 'Royal Chettinad theme.'],
  [4, 'Reception', '2027-02-15', 'evening', 'Madurai Residency Hall', 'Madurai', 800, 250000, 'Priya Raman', '9876543210', 'new', null, 'Same couple as the 14 Feb wedding.'],
  [1, 'Wedding', '2026-11-30', 'full-day', 'Sri Meenakshi Mahal', 'Dindigul', 600, 900000, 'Arun Prakash', '9003311224', 'completed', 880000, ''],
  [3, 'Housewarming', '2026-12-20', 'morning', 'New house, KK Nagar', 'Madurai', 120, 120000, 'Lakshmi Narayanan', '9566778899', 'cancelled', null, 'Postponed to next year.'],
  [7, 'Conference', '2027-02-06', 'full-day', 'Madurai Kamaraj University Auditorium', 'Madurai', 500, 800000, 'IMA Madurai (Dr Senthil)', '9842011223', 'quoted', 760000, 'Two-day doctors conference, need LED wall and help desk.'],
  [11, 'Annual day', '2027-01-30', 'evening', 'School grounds', 'Madurai', 1500, 350000, 'St. Mary\'s School (Principal)', '9488001122', 'confirmed', 330000, 'Stage for 40 performances, sound and lights.'],
];

const created = ['2026-12-11', '2026-12-09', '2026-12-08', '2026-12-12', '2026-12-12', '2026-12-10', '2026-10-15', '2026-11-20', '2026-12-05', '2026-12-01'];

export const mockBookings: EventBooking[] = seeds.map(([service_id, event_type, event_date, time_slot, venue, city, guests, budget, contact_name, phone, status, quote, notes], i) => ({
  id: i + 1,
  booking_number: `VB${(2401 + i).toString()}`,
  user_id: null,
  vendor_id: 1,
  service_id,
  event_type,
  event_date,
  time_slot,
  venue,
  city,
  guests,
  budget: budget * 100,
  currency: 'INR',
  contact_name,
  phone,
  email: `${contact_name.split(' ')[0].toLowerCase()}@example.com`,
  notes,
  status,
  quoted_amount: quote === null ? null : quote * 100,
  vendor_earning: quote === null ? null : quote * 100, // 0% commission in Phase 1
  platform_fee: quote === null ? null : 0,
  admin_notes: '',
  created_at: created[i],
}));

export const BOOKINGS_KEY = 'vaibhavam.bookings';
