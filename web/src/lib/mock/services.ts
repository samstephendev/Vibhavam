import type { EventService, ServiceGroup } from '../types';

// The 12 services from the Vaibhavam company profile. Starting prices are placeholders to confirm.
type Seed = [ServiceGroup, string, string, string, string[], number];

const seeds: Seed[] = [
  ['weddings', 'Wedding planning', 'One team for the whole wedding, from muhurtham to reception.',
    'We plan and run weddings end to end, and also 25th and 50th anniversaries and silver jubilees. Décor, stage, photography, guest stay and transport are handled by one team, so your family can enjoy the day.',
    ['Floral and theme décor', 'Stage set-up and car decoration', 'Mehandi, rangoli and make-up artists', 'Guest accommodation and transport', 'Halls and wedding lawns', 'Sound and lighting'], 50000000],
  ['weddings', 'Theme weddings', 'A wedding or party built around a theme you choose.',
    'Themes make a celebration memorable: royal Rajasthan, carnival, Bollywood sangeet or a design made only for you. We create the concept, styling, décor and entertainment around it.',
    ['Custom theme concept', 'Matching décor and costumes', 'Live band, DJ and dance troupes', 'Sangeet and dandiya nights'], 75000000],
  ['weddings', 'Mandap & stage décor', 'Flower mandaps, stage backdrops and entrance arches.',
    'Our mandap and stage teams design exotic floral mandaps, theme stages and entrances, for weddings at home, in halls or on lawns.',
    ['Exotic floral mandaps', 'Theme stage backdrops', 'Entrance arches and walkways', 'Décor at home'], 15000000],
  ['weddings', 'Photo & video', 'Wedding, couple and corporate photography and film.',
    'Candid and traditional wedding coverage, couple shoots outdoors, and corporate photo and video, so the day can be relived.',
    ['Wedding photo and video', 'Couple photoshoots outdoors', 'Corporate photo and video', 'Albums and highlight films'], 8000000],
  ['corporate', 'Corporate events', 'Events that launch, motivate and reward.',
    'Corporate events share company strategy, launch products, train and reward staff, and build your brand with customers. We run CRM and dealer meets, award nights and family days.',
    ['Dealer and CRM meets', 'Award nights', 'Staff and family days', 'Stage, sound and LED walls'], 20000000],
  ['celebrations', 'Birthday parties', 'Theme décor and entertainment for every age.',
    'From a first birthday to a 50th: fairy, superhero, Hawaiian or Arabian themes, with entertainers, live music, food and drinks arranged for you.',
    ['Theme décor for all ages', 'Magicians, fire eaters and dancers', 'DJ, live band and singers', 'Venue and catering coordination'], 3000000],
  ['corporate', 'Conferences', 'Conferences, press meets and delegate events.',
    'We set up and run conferences of every size, from press meets to national conventions, with stage, AV and hospitality staff.',
    ['Backdrop and stage set-up', 'Sound, light and DJ', 'Projectors, screens and LED walls', 'Hostesses and help desk'], 25000000],
  ['corporate', 'Seminars', 'Seminars and workshops that run on time.',
    'For seminars and recurring workshops we handle the venue, stage, AV, compère and help desk, so speakers can focus on the talk.',
    ['Help desk and hostesses', 'Professional sound and light', 'Projectors and LCD screens', 'Compère and stage manager'], 10000000],
  ['corporate', 'Exhibitions', 'Exhibitions and expos that bring in visitors.',
    'Exhibitions let you reach a larger audience. We plan the layout, build stalls and run the event, as we did for CIPET, NCCI and Startup TN Expo.',
    ['Layout and stall design', 'Stall fabrication', 'Visitor registration', 'Branding and signage'], 30000000],
  ['corporate', 'Promotional activities', 'Campaigns that put your brand in front of people.',
    'Road shows, mall activations and on-ground campaigns that tell people about your products and services and why they help.',
    ['Road shows and activations', 'Promoters and anchors', 'Branded set-ups', 'Advertising campaigns'], 10000000],
  ['celebrations', 'Annual day celebrations', 'School and college annual days and sports days.',
    'Annual days give students a stage for music, dance, drama and science. We set up the stage, sound, lights and seating, and run the show.',
    ['Stage, sound and light', 'Seating and backstage', 'Chief guest reception', 'Sports day set-up'], 15000000],
  ['corporate', 'Product launches', 'High-impact launches that build buzz.',
    'A product launch debuts something new. We design a show with stage, reveal, lighting and media so your launch is talked about.',
    ['Concept and reveal moment', 'Stage, LED and lighting', 'Media and guest management', 'Celebrity and anchor booking'], 40000000],
];

export const serviceGroups: { key: ServiceGroup; label: string }[] = [
  { key: 'weddings', label: 'Weddings' },
  { key: 'corporate', label: 'Corporate' },
  { key: 'celebrations', label: 'Celebrations' },
];

const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const eventServices: EventService[] = seeds.map(([group, name, summary, description, highlights, starting_price], i) => ({
  id: i + 1,
  vendor_id: 1,
  group,
  name,
  slug: slugify(name),
  summary,
  description,
  highlights,
  starting_price,
  currency: 'INR',
  image: `/images/services/${slugify(name)}.jpg`, // stand-in photo from the company profile; swap for real event photos later
  is_active: true,
}));

export const SERVICES_KEY = 'vaibhavam.services';
