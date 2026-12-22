import type { PastEvent, PortfolioCategory } from '../types';

// From "List of programs we have done" in the company profile.
export const pastEvents: PastEvent[] = [
  { id: 1, category: 'community', kind: 'Conference', title: "Sree Ramakrishnar – Swami Vivekanandar Devotees' 18th Conference", place: 'Madurai', note: 'Presided by Dr APJ Abdul Kalam' },
  { id: 2, category: 'education', kind: 'Convocation', title: 'Vickram College of Engineering Convocation', place: 'Madurai', note: 'Presided by Tamil Nadu Governor K. Rosaiah' },
  { id: 3, category: 'government', kind: 'Inauguration', title: 'ELCOT IT Park Opening Ceremony', place: 'Madurai' },
  { id: 4, category: 'corporate', kind: 'Centenary', title: 'Tamilnad Mercantile Bank Centenary Celebration', place: 'Thoothukudi' },
  { id: 5, category: 'community', kind: 'Satsang', title: 'Art of Living Maha Satsang with Sri Sri Ravi Shankar', place: 'Tamukkam Ground, Madurai' },
  { id: 6, category: 'government', kind: 'Exhibition', title: 'CIPET Awareness Exhibition (Central Government)', place: 'Madurai' },
  { id: 7, category: 'government', kind: 'Expo', title: 'Startup TN Expo', place: 'Madurai' },
  { id: 8, category: 'corporate', kind: 'Conference', title: 'ICAI Southern India Regional Council Conference', place: 'Madura College, Madurai' },
  { id: 9, category: 'education', kind: 'Ceremony', title: 'Anna University of Technology Land Warming Ceremony', place: 'Madurai' },
  { id: 10, category: 'community', kind: 'Conference', title: 'Lions, Rotary and JCI National Conferences', place: 'Tamil Nadu', note: 'Including Lions International Club 2024' },
  { id: 11, category: 'corporate', kind: 'Conference', title: 'Doctors Conferences', place: 'Madurai and Kodaikanal' },
  { id: 12, category: 'corporate', kind: 'Exhibition', title: 'NCCI and NCC Exhibitions', place: 'Madurai' },
];

// Sister companies from the profile. Wedding products and flowers are sold by Kothai Pookadai.
export const sisterCompanies = [
  { name: 'Kothai Pookadai', tagline: 'Flower and wedding store', logo: '/images/sister/kothai.png', text: 'Our newest firm, specialising in flowers and wedding products.' },
  { name: 'Dhanam Decorators', tagline: 'Excel Excellence...', logo: '/images/sister/dhanam.png', text: 'Decoration services for halls, homes and functions.' },
  { name: 'Hayagreeva Interior & Exterior', tagline: 'Interior & exterior', logo: '/images/sister/hayagreeva.png', text: 'Interior and exterior design and fit-outs.' },
];

export const portfolioCategories: { key: PortfolioCategory; label: string }[] = [
  { key: 'corporate', label: 'Corporate & professional' },
  { key: 'government', label: 'Government & public' },
  { key: 'education', label: 'Education' },
  { key: 'community', label: 'Community & spiritual' },
];

// Organisations whose events we have run (from the company profile). Names only, no logos.
export const organisations = [
  'ELCOT', 'Tamilnad Mercantile Bank', 'CIPET', 'Startup TN', 'Anna University of Technology', 'ICAI',
  'Vickram College of Engineering', 'Lions Clubs', 'Rotary', 'JCI', 'Art of Living', 'NCC',
];

// Where we usually work.
export const serviceAreas = ['Madurai', 'Dindigul', 'Theni', 'Kodaikanal', 'Thoothukudi', 'Sivakasi'];
