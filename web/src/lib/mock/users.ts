import type { User, Vendor } from '../types';

// Mock accounts. Sign in with any password using one of these emails.
export const mockUsers: User[] = [
  { id: 1, name: 'Vaibhavam Admin', email: 'admin@vaibhavam.in', phone: '9344806784', role: 'admin', vendor_id: null, is_active: true, created_at: '2025-01-05' },
  { id: 2, name: 'Vaibhavam Events', email: 'vendor@vaibhavam.in', phone: '9894600206', role: 'vendor', vendor_id: 1, is_active: true, created_at: '2025-01-05' },
  { id: 3, name: 'Priya Raman', email: 'priya@example.com', phone: '9876543210', role: 'customer', vendor_id: null, is_active: true, created_at: '2026-08-14' },
  { id: 4, name: 'Karthik Sundaram', email: 'karthik@example.com', phone: '9840012345', role: 'customer', vendor_id: null, is_active: true, created_at: '2026-09-02' },
  { id: 5, name: 'Meena Lakshmi', email: 'meena@example.com', phone: '9123456780', role: 'customer', vendor_id: null, is_active: true, created_at: '2026-10-21' },
  { id: 6, name: 'Arun Prakash', email: 'arun@example.com', phone: '9003311224', role: 'customer', vendor_id: null, is_active: false, created_at: '2026-11-08' },
];

export const mockVendors: Vendor[] = [
  { id: 1, user_id: 2, name: 'Vaibhavam Event Architects', commission_percent: 0, status: 'active', created_at: '2025-01-05' },
];
