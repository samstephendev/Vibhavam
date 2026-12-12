import { categories as seedCategories } from '../../features/storefront/data/categories';
import { products as seedProducts } from '../../features/storefront/data/products';
import { store } from '../../features/storefront/data/store';
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from '../money';
import type { Category, EventBooking, Order, Product, StoreSettings, User, Vendor } from '../types';
import { usePersistentState } from '../usePersistentState';
import { BOOKINGS_KEY, mockBookings } from './bookings';
import { mockOrders, ORDERS_KEY } from './orders';
import { mockUsers, mockVendors } from './users';

// One hook per future API resource. Each becomes a fetch to /api/... later.
export const useBookings = () => usePersistentState<EventBooking[]>(BOOKINGS_KEY, mockBookings);
export const useOrders = () => usePersistentState<Order[]>(ORDERS_KEY, mockOrders);
export const useProducts = () => usePersistentState<Product[]>('vaibhavam.products', seedProducts);
export const useCategories = () => usePersistentState<Category[]>('vaibhavam.categories', seedCategories);
export const useUsers = () => usePersistentState<User[]>('vaibhavam.users', mockUsers);
export const useVendors = () => usePersistentState<Vendor[]>('vaibhavam.vendors', mockVendors);

export const defaultSettings: StoreSettings = {
  name: store.name,
  tagline: store.tagline,
  phone: store.phones[0],
  email: store.email,
  address: store.address,
  free_shipping_from: FREE_SHIPPING_FROM,
  shipping_fee: SHIPPING_FEE,
  accept_bookings: true,
};
export const useSettings = () => usePersistentState<StoreSettings>('vaibhavam.settings', defaultSettings);
