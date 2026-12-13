import type { BookingStatus } from './types';

export const bookingStatuses: BookingStatus[] = ['new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled'];

export const eventTypes = [
  'Wedding', 'Engagement', 'Reception', 'Sangeet', 'Anniversary', 'Birthday', 'Housewarming',
  'Conference', 'Seminar', 'Exhibition', 'Product launch', 'Corporate', 'Annual day', 'Religious or public function', 'Other',
];

export const timeSlots = [
  { value: 'morning', label: 'Morning' },
  { value: 'evening', label: 'Evening' },
  { value: 'full-day', label: 'Full day' },
];

export function label(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ');
}
