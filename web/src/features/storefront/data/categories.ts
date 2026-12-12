import type { Category } from '../../../lib/types';

export const categories: Category[] = [
  { id: 1, name: 'Wedding Cards', slug: 'wedding-cards' },
  { id: 2, name: 'Return Gifts', slug: 'return-gifts' },
  { id: 3, name: 'Trays & Hampers', slug: 'trays-hampers' },
  { id: 4, name: 'Flowers & Garlands', slug: 'flowers-garlands' },
  { id: 5, name: 'Bridal Essentials', slug: 'bridal-essentials' },
  { id: 6, name: 'Decor & Lights', slug: 'decor-lights' },
];

export function categoryById(id: number): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
