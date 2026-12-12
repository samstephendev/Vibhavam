import type { Product } from '../../../lib/types';

// Mock catalogue based on the Vaibhavam profile. Prices are in paise (₹1 = 100 paise).
// [name, category_id, price, mrp, stock, short description, featured]
type Seed = [string, number, number, number, number, string, boolean?];

const seeds: Seed[] = [
  ['Classic Red & Gold Wedding Card', 1, 4500, 6000, 500, 'Foil-printed card with envelope. Price per card.', true],
  ['Laser-Cut Ivory Invitation', 1, 7500, 9500, 300, 'Intricate laser-cut jacket, matte insert.'],
  ['Temple Motif Scroll Invite', 1, 12000, 15000, 120, 'Rolled scroll in a fabric pouch.'],
  ['Brass Kumkum Box Return Gift', 2, 14900, 19900, 200, 'Polished brass, gift-wrapped.', true],
  ['Mini Brass Diya Pair', 2, 9900, 12900, 350, 'Pair of hand-finished diyas in a box.'],
  ['Jute Potli Bag (Pack of 10)', 2, 49900, 59900, 0, 'Printed jute pouches for thamboolam.'],
  ['Dry Fruit Tray, 500 g', 3, 129900, 149900, 40, 'Almonds, cashews, raisins and pistachios.', true],
  ['Seasonal Fruit Basket', 3, 89900, 109900, 25, 'Decorated cane basket with fresh fruits.'],
  ['Saree Packing Box', 3, 34900, 44900, 60, 'Velvet-lined box with window lid.'],
  ['Jasmine Garland (Malai)', 4, 59900, 69900, 30, 'Fresh Madurai malli, made to order.', true],
  ['Rose & Tuberose Varmala Pair', 4, 249900, 299900, 12, 'Wedding garland pair for the couple.'],
  ['Marigold Toran, 6 ft', 4, 39900, 49900, 4, 'Fresh marigold door hanging.'],
  ['Bridal One-Day Kit', 5, 199900, 249900, 15, 'Pins, safety kit, touch-up essentials and more.', true],
  ['Mehandi Cone Set (12)', 5, 29900, 34900, 80, 'Natural henna cones, chemical-free.'],
  ['Warm White Fairy Lights, 10 m', 6, 49900, 64900, 70, 'Plug-in LED string, indoor and outdoor.', true],
  ['Brass Urli with Floating Candles', 6, 179900, 219900, 0, '12-inch urli with 6 floating candles.'],
];

function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const products: Product[] = seeds.map(([name, category_id, price, mrp, stock, short, featured], i) => ({
  id: i + 1,
  vendor_id: 1, // the store owner (Phase 1 has one vendor)
  category_id,
  name,
  slug: slugify(name),
  short_description: short,
  description: `${short} Prepared by the Vaibhavam team in Madurai and checked by hand before it leaves us. Bulk orders for weddings and events are welcome.`,
  price,
  mrp,
  currency: 'INR',
  stock,
  is_featured: Boolean(featured),
}));

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
