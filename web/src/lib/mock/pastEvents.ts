import type { PastEvent } from '../types';

// From "List of programs we have done" in the company profile.
export const pastEvents: PastEvent[] = [
  { id: 1, kind: 'Conference', title: "Sree Ramakrishnar – Swami Vivekanandar Devotees' 18th Conference", place: 'Madurai', note: 'Presided by Dr APJ Abdul Kalam' },
  { id: 2, kind: 'Convocation', title: 'Vickram College of Engineering Convocation', place: 'Madurai', note: 'Presided by Tamil Nadu Governor K. Rosaiah' },
  { id: 3, kind: 'Inauguration', title: 'ELCOT IT Park Opening Ceremony', place: 'Madurai' },
  { id: 4, kind: 'Centenary', title: 'Tamilnad Mercantile Bank Centenary Celebration', place: 'Thoothukudi' },
  { id: 5, kind: 'Satsang', title: 'Art of Living Maha Satsang with Sri Sri Ravi Shankar', place: 'Tamukkam Ground, Madurai' },
  { id: 6, kind: 'Exhibition', title: 'CIPET Awareness Exhibition (Central Government)', place: 'Madurai' },
  { id: 7, kind: 'Expo', title: 'Startup TN Expo', place: 'Madurai' },
  { id: 8, kind: 'Conference', title: 'ICAI Southern India Regional Council Conference', place: 'Madura College, Madurai' },
  { id: 9, kind: 'Ceremony', title: 'Anna University of Technology Land Warming Ceremony', place: 'Madurai' },
  { id: 10, kind: 'Conference', title: 'Lions, Rotary and JCI National Conferences', place: 'Tamil Nadu', note: 'Including Lions International Club 2024' },
  { id: 11, kind: 'Conference', title: 'Doctors Conferences', place: 'Madurai and Kodaikanal' },
  { id: 12, kind: 'Exhibition', title: 'NCCI and NCC Exhibitions', place: 'Madurai' },
];

// Sister companies from the profile. Wedding products and flowers are sold by Kothai Pookadai.
export const sisterCompanies = [
  { name: 'Kothai Pookadai', text: 'Flowers, garlands and wedding products: cards, return gifts, trays and more.' },
  { name: 'Dhanam Decorators', text: 'Decoration services for halls, homes and functions.' },
  { name: 'Hayagreeva Interior & Exterior', text: 'Interior and exterior design and fit-outs.' },
];
