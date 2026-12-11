import type { Category } from '../../../lib/types';

export const categories: Category[] = [
  { id: 1, name: 'Clothing', slug: 'clothing' },
  { id: 2, name: 'Home & Living', slug: 'home-living' },
  { id: 3, name: 'Beauty', slug: 'beauty' },
  { id: 4, name: 'Kitchen', slug: 'kitchen' },
  { id: 5, name: 'Handicrafts', slug: 'handicrafts' },
  { id: 6, name: 'Gourmet', slug: 'gourmet' },
];

export function getCategory(id: number): Category | undefined {
  return categories.find((c) => c.id === id);
}
