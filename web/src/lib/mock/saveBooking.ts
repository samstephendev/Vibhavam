import type { EventBooking } from '../types';
import { readStored } from '../usePersistentState';
import { todayISO } from '../validate';
import { BOOKINGS_KEY, mockBookings } from './bookings';

export type NewBooking = Omit<EventBooking, 'id' | 'booking_number' | 'status' | 'quoted_amount' | 'vendor_earning' | 'platform_fee' | 'admin_notes' | 'created_at' | 'currency'>;

/**
 * Mock "POST /api/bookings": saves in this browser so it shows up in the admin panel.
 * Throws if the browser refuses to store it; callers show a "please call us" message.
 */
export function saveBooking(input: NewBooking): EventBooking {
  const all = readStored<EventBooking[]>(BOOKINGS_KEY, mockBookings);
  const id = Math.max(0, ...all.map((b) => b.id)) + 1;
  const booking: EventBooking = {
    ...input,
    id,
    booking_number: `VB${2400 + id}`,
    currency: 'INR',
    status: 'new',
    quoted_amount: null,
    vendor_earning: null,
    platform_fee: null,
    admin_notes: '',
    created_at: todayISO(),
  };
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify([booking, ...all]));
  return booking;
}
