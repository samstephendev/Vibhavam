import type { Product } from '../../../lib/types';

// Mock catalogue. Prices are in paise (₹1 = 100 paise).
type Seed = [
  name: string,
  category_id: number,
  price: number,
  mrp: number,
  stock: number,
  rating: number,
  reviews: number,
  tone: string,
  short: string,
  featured?: boolean,
];

const seeds: Seed[] = [
  ['Handloom Cotton Kurta', 1, 129900, 179900, 24, 4.6, 182, '#E0F2F1', 'Breathable handwoven cotton, relaxed fit.', true],
  ['Block-Print Mulmul Dupatta', 1, 79900, 99900, 40, 4.4, 96, '#FDE68A', 'Soft mulmul with hand block prints.'],
  ['Linen Nehru Jacket', 1, 249900, 329900, 8, 4.7, 61, '#D6D3D1', 'Tailored linen with wooden buttons.', true],
  ['Chanderi Silk Saree', 1, 489900, 599900, 5, 4.8, 44, '#FBCFE8', 'Lightweight Chanderi with zari border.'],
  ['Jaipuri Cotton Bedsheet Set', 2, 149900, 219900, 30, 4.5, 310, '#BFDBFE', 'King size, 2 pillow covers included.', true],
  ['Terracotta Table Lamp', 2, 189900, 249900, 0, 4.3, 27, '#FED7AA', 'Hand-shaped terracotta base, linen shade.'],
  ['Macramé Wall Hanging', 2, 69900, 89900, 18, 4.2, 53, '#F5F5F4', 'Hand-knotted cotton cord, 60 cm.'],
  ['Kumkumadi Face Oil', 3, 89900, 109900, 50, 4.6, 421, '#FECACA', 'Saffron-infused Ayurvedic night oil, 30 ml.', true],
  ['Rose & Sandalwood Soap (Pack of 3)', 3, 44900, 54900, 75, 4.4, 208, '#FCE7F3', 'Cold-processed, no parabens.'],
  ['Herbal Hair Oil', 3, 54900, 64900, 3, 4.5, 167, '#D9F99D', 'Bhringraj and amla blend, 200 ml.'],
  ['Brass Diya Set of 4', 5, 99900, 149900, 22, 4.8, 139, '#FDE047', 'Polished brass, hand-finished.', true],
  ['Blue Pottery Vase', 5, 159900, 199900, 9, 4.6, 38, '#BAE6FD', 'Jaipur blue pottery, 25 cm.'],
  ['Copper Water Bottle', 4, 119900, 159900, 60, 4.5, 512, '#FDBA74', 'Pure copper, leak-proof cap, 1 L.', true],
  ['Cast Iron Dosa Tawa', 4, 179900, 229900, 14, 4.7, 233, '#A8A29E', 'Pre-seasoned, 12 inch.'],
  ['Single-Origin Darjeeling Tea', 6, 64900, 79900, 45, 4.7, 198, '#BBF7D0', 'First flush, 100 g loose leaf.'],
  ['Kashmiri Saffron 1 g', 6, 49900, 59900, 0, 4.9, 87, '#FECDD3', 'Grade A Mongra saffron.'],
];

function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const products: Product[] = seeds.map((s, i) => ({
  id: i + 1,
  vendor_id: 1,
  category_id: s[1],
  name: s[0],
  slug: slugify(s[0]),
  short_description: s[8],
  description: `${s[8]} Made in small batches by artisans we work with directly. Every piece is checked by hand before it ships, so small variations in colour and texture are part of its character.`,
  price: s[2],
  mrp: s[3],
  currency: 'INR',
  stock: s[4],
  rating: s[5],
  review_count: s[6],
  tone: s[7],
  is_featured: Boolean(s[9]),
  created_at: new Date(Date.UTC(2026, 10, 1 + i)).toISOString(),
}));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
