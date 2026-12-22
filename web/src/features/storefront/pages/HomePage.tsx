import { ArrowRight, Camera, Check, Flower2, Lightbulb, MapPinned, Music, Phone, Speaker } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import ImagePlaceholder from '../../../components/ImagePlaceholder';
import { useServices } from '../../../lib/mock/useMockData';
import { useMockLoading } from '../../../lib/useMockLoading';
import EnquiryForm from '../components/EnquiryForm';
import Organisations from '../components/Organisations';
import PortfolioGrid from '../components/PortfolioGrid';
import ServiceCard, { ServiceCardSkeleton } from '../components/ServiceCard';
import SisterCompanies from '../components/SisterCompanies';
import { store } from '../data/store';

// What the team handles on every event, whatever the service.
const capabilities = [
  { icon: Lightbulb, title: 'Concept & design', text: 'Themes, mood boards and layouts made for your event.' },
  { icon: Flower2, title: 'Stage & décor', text: 'Mandaps, stages, entrances and floral work.' },
  { icon: Speaker, title: 'Sound, light & AV', text: 'PA, lighting, LED walls, projectors and screens.' },
  { icon: MapPinned, title: 'Venue & logistics', text: 'Halls, lawns, guest stay, transport and help desks.' },
  { icon: Music, title: 'Artists & entertainment', text: 'Anchors, live bands, DJs, dancers and performers.' },
  { icon: Camera, title: 'Photo & video', text: 'Candid, traditional and drone coverage.' },
];

const counters = [
  ['2005', 'Year we started'],
  ['10+', 'Full-time planners'],
  ['100+', 'Crew on the big days'],
  ['12', 'Event services'],
];

// Stand-in gallery photos from the company profile; swap for real event photos later.
const gallery = [
  { src: 'mandap', label: 'Wedding mandap' },
  { src: 'stage', label: 'Floral stage backdrop' },
  { src: 'sangeet', label: 'Sangeet night' },
  { src: 'wedding-hall', label: 'Wedding hall décor' },
  { src: 'dance', label: 'Sangeet dance' },
  { src: 'aisle', label: 'Wedding aisle' },
  { src: 'couple', label: 'Couple photoshoot' },
];

const promises = ['One team from first call to final pack-up', 'Designs made for your event, not copied', 'Clear, itemised quotes'];

export default function HomePage() {
  const loading = useMockLoading();
  const [services] = useServices();
  const active = services.filter((s) => s.is_active);

  return (
    <div className="space-y-20 pb-4">
      {/* Hero: text and image side by side */}
      <section className="container-page grid gap-8 pt-8 lg:grid-cols-2 lg:items-center lg:pt-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Vaibhavam Event Architects · Madurai</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            Events designed, built and run <span className="text-primary">end to end</span>
          </h1>
          <p className="mt-5 max-w-lg text-ink-muted sm:text-lg">
            Weddings, conferences, exhibitions and state functions across Tamil Nadu, planned by one team since 2005.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/book">Book an event <ArrowRight className="h-4 w-4" /></Button>
            <Button to="/portfolio" variant="outline">See our work</Button>
          </div>
        </div>
        <div className="relative">
          <ImagePlaceholder label="Hero photo" src="/images/gallery/hero.jpg" alt="A stage designed by Vaibhavam" className="aspect-[4/3] w-full rounded-card shadow-soft" />
          <div className="card absolute -bottom-5 left-4 flex items-center gap-3 px-4 py-3 shadow-soft sm:left-6">
            <span className="text-2xl font-bold text-accent-text">20+</span>
            <span className="text-xs leading-tight text-ink-muted">years of<br />celebrations</span>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="container-page">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">What we do</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Everything an event needs, under one roof</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card flex gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text"><Icon className="h-5 w-5" /></span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Services</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Pick the event you are planning</h2>
          </div>
          <Link to="/services" className="shrink-0 text-sm font-semibold text-primary hover:underline">All services</Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {loading ? Array.from({ length: 8 }, (_, i) => <ServiceCardSkeleton key={i} />) : active.slice(0, 8).map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>

      {/* Brand statement */}
      <section className="bg-secondary py-16 text-white">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-3xl font-bold sm:text-4xl">Vai·bha·vam</p>
            <p className="mt-1 text-sm italic text-white/70">noun · grandeur, splendour, a celebration done in style</p>
            <p className="mt-6 max-w-lg text-white/85">
              That is the promise in our name. We started in 2005 to bring professional planning to a business run by mandap owners and tent
              operators, and we still treat every event, big or small, as a chance to create everlasting memories.
            </p>
            <Button to="/about" variant="outline" className="mt-8 border-white/30 bg-transparent text-white hover:border-white">Our story</Button>
          </div>
          <ul className="space-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-card border border-white/10 bg-white/5 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-on"><Check className="h-4 w-4" /></span>
                <span className="font-medium">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Portfolio */}
      <section className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Portfolio</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Landmark events we have run</h2>
          </div>
          <Link to="/portfolio" className="shrink-0 text-sm font-semibold text-primary hover:underline">View all</Link>
        </div>
        <div className="mt-8"><PortfolioGrid limit={6} /></div>
      </section>

      {/* Gallery strip */}
      <section className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Gallery</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Moments from our events</h2>
          </div>
          <Link to="/portfolio" className="shrink-0 text-sm font-semibold text-primary hover:underline">See portfolio</Link>
        </div>
        <div className="mt-8 grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[180px] lg:grid-cols-4">
          {gallery.map((g, i) => (
            <ImagePlaceholder key={g.src} label={g.label} src={`/images/gallery/${g.src}.jpg`} alt={g.label} className={`h-full w-full rounded-card ${i === 0 ? 'col-span-2 row-span-2' : ''} ${i === 3 || i === 6 ? 'lg:col-span-2' : ''}`} />
          ))}
        </div>
      </section>

      <div className="container-page"><Organisations /></div>

      {/* Counters */}
      <section className="container-page grid grid-cols-2 gap-3 lg:grid-cols-4">
        {counters.map(([n, l]) => (
          <div key={l} className="card p-6 text-center">
            <p className="text-3xl font-bold text-accent-text sm:text-4xl">{n}</p>
            <p className="mt-1 text-sm text-ink-muted">{l}</p>
          </div>
        ))}
      </section>

      <div className="container-page"><SisterCompanies /></div>

      {/* Enquiry */}
      <section className="container-page">
        <div className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Get in touch</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Ready to plan?</h2>
            <p className="mt-3 text-sm text-ink-muted">Share a few details and we will call you back with ideas and a quote.</p>
            <a href={`tel:+91${store.phones[0].replace(/\D/g, '')}`} className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-primary">
              <Phone className="h-4 w-4 text-primary" /> {store.phones[0]}
            </a>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </div>
  );
}
