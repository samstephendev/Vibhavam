import { store } from '../../features/storefront/data/store';
import type { EventBooking, EventService, StoreSettings, User, Vendor } from '../types';
import { usePersistentState } from '../usePersistentState';
import { BOOKINGS_KEY, mockBookings } from './bookings';
import { eventServices, SERVICES_KEY } from './services';
import { mockUsers, mockVendors } from './users';

// One hook per future API resource. Each becomes a fetch to /api/... later.
export const useBookings = () => usePersistentState<EventBooking[]>(BOOKINGS_KEY, mockBookings);
export const useServices = () => usePersistentState<EventService[]>(SERVICES_KEY, eventServices);
export const useUsers = () => usePersistentState<User[]>('vaibhavam.users', mockUsers);
export const useVendors = () => usePersistentState<Vendor[]>('vaibhavam.vendors', mockVendors);

export const defaultSettings: StoreSettings = {
  name: store.name,
  tagline: store.tagline,
  phone: store.phones[0],
  email: store.email,
  address: store.address,
  accept_bookings: true,
};
export const useSettings = () => usePersistentState<StoreSettings>('vaibhavam.settings', defaultSettings);
