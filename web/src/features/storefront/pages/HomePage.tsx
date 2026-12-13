import { ArrowRight, CalendarCheck, ClipboardList, Landmark, PartyPopper, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import { pastEvents } from '../../../lib/mock/pastEvents';
import { useServices } from '../../../lib/mock/useMockData';
import { useMockLoading } from '../../../lib/useMockLoading';
import ServiceCard, { ServiceCardSkeleton } from '../components/ServiceCard';
import SisterCompanies from '../components/SisterCompanies';
import { store } from '../data/store';

const steps = [
  { icon: Phone, title: 'Tell us', text: 'Send a booking request or call. We get back within one working day.' },
  { icon: ClipboardList, title: 'Plan together', text: 'We visit the venue, share ideas and fix the details with you.' },
  { icon: CalendarCheck, title: 'Get a quote', text: 'A clear, itemised quote. Confirm with an advance.' },
  { icon: PartyPopper, title: 'Celebrate', text: 'Our team sets up and runs the day, so you can enjoy it.' },
];

const stats = [
  ['2005', 'Planning events since'],
  ['100+', 'Crew on every big day'],
  ['12', 'Event services'],
];

export default function HomePage() {
  const loading = useMockLoading();
  const [services] = useServices();
  const active = services.filter((s) => s.is_active);

  return (
    <div className="container-page space-y-16 pt-4 sm:pt-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-card bg-secondary">
        <img src="/images/hero-stage.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
        <div className="relative max-w-xl px-6 py-14 text-white sm:px-10 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/80">Vaibhavam Event Architects · Madurai</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">Creating everlasting memories</h1>
          <p className="mt-4 text-sm text-white/85 sm:text-base">
            Weddings, conferences, exhibitions and celebrations, designed and run end to end by one team since 2005.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/book">Book an event <ArrowRight className="h-4 w-4" /></Button>
            <Button to="/services" variant="outline" className="border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20 dark:bg-white/10 dark:text-white">
              Our services
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-3">
        {stats.map(([n, l]) => (
          <div key={l} className="card p-4 text-center sm:p-6">
            <p className="text-2xl font-bold text-primary sm:text-3xl">{n}</p>
            <p className="mt-1 text-xs text-ink-muted sm:text-sm">{l}</p>
          </div>
        ))}
      </section>

      {/* Services */}
      <section>
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-bold sm:text-2xl">What we do</h2>
          <Link to="/services" className="text-sm font-semibold text-primary hover:underline">All services</Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }, (_, i) => <ServiceCardSkeleton key={i} />)
            : active.slice(0, 8).map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>

      {/* How it works */}
      <section className="card p-6 sm:p-10">
        <h2 className="text-xl font-bold sm:text-2xl">How booking works</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white"><Icon className="h-5 w-5" /></span>
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Step {i + 1}</span>
              </div>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Past events */}
      <section>
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-bold sm:text-2xl">Trusted for landmark events</h2>
          <Link to="/past-events" className="text-sm font-semibold text-primary hover:underline">See all</Link>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pastEvents.slice(0, 6).map((e) => (
            <li key={e.id} className="card flex gap-3 p-5">
              <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">{e.title}</p>
                <p className="mt-1 text-xs text-ink-muted">{e.note ?? e.kind} · {e.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <SisterCompanies />

      {/* CTA */}
      <section className="rounded-card bg-secondary p-6 text-white sm:p-10 dark:bg-surface dark:ring-1 dark:ring-line">
        <h2 className="text-xl font-bold sm:text-2xl">Planning an event?</h2>
        <p className="mt-2 max-w-xl text-sm text-white/80 dark:text-ink-muted">Tell us the date and what you have in mind. We will call you back with ideas and a quote.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/book">Book an event</Button>
          <a href={`tel:+91${store.phones[0].replace(/\D/g, '')}`} className="inline-flex h-11 items-center gap-2 rounded-control border border-white/30 px-5 text-sm font-semibold text-white hover:border-white dark:border-line dark:text-ink">
            <Phone className="h-4 w-4" /> {store.phones[0]}
          </a>
        </div>
      </section>
    </div>
  );
}
