import type { BookingStatus, OrderStatus } from './types';

export const bookingStatuses: BookingStatus[] = ['new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled'];
export const orderStatuses: OrderStatus[] = ['pending', 'paid', 'packed', 'shipped', 'delivered', 'cancelled', 'refunded'];

export const eventTypes = ['Wedding', 'Engagement', 'Reception', 'Birthday', 'Housewarming', 'Corporate', 'Other'];

export const timeSlots = [
  { value: 'morning', label: 'Morning' },
  { value: 'evening', label: 'Evening' },
  { value: 'full-day', label: 'Full day' },
];

export function label(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ');
}
