import type { EventService } from '../types';

// Event services from the Vaibhavam company profile. Starting prices are placeholders.
const seeds: [string, string, number][] = [
  ['Wedding planning', 'Full planning and coordination, from muhurtham to reception.', 50000000],
  ['Theme weddings', 'Concept, styling and décor built around a theme you choose.', 75000000],
  ['Mandap & stage décor', 'Flower mandaps, stage backdrops and entrance arches.', 15000000],
  ['Photo & video', 'Candid photography, traditional video and drone coverage.', 8000000],
  ['Corporate events', 'Conferences, dealer meets, launches and award nights.', 20000000],
  ['Birthday parties', 'Themed décor, entertainment and catering coordination.', 3000000],
];

export const eventServices: EventService[] = seeds.map(([name, description, starting_price], i) => ({
  id: i + 1,
  vendor_id: 1,
  name,
  slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-'),
  description,
  starting_price,
  currency: 'INR',
}));

export function serviceById(id: number): EventService | undefined {
  return eventServices.find((s) => s.id === id);
}
