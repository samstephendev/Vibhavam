import { ArrowLeft, Check, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Button from '../../../components/Button';
import ImagePlaceholder from '../../../components/ImagePlaceholder';
import { useServices } from '../../../lib/mock/useMockData';
import { formatMoney } from '../../../lib/money';
import ServiceCard from '../components/ServiceCard';
import ServiceIcon from '../components/ServiceIcon';
import { store } from '../data/store';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [services] = useServices();
  const service = services.find((s) => s.slug === slug && s.is_active);
  if (!service) return <NotFoundPage />;

  const related = services.filter((s) => s.is_active && s.group === service.group && s.id !== service.id).slice(0, 3);

  return (
    <div className="container-page space-y-12 py-8">
      <Link to="/services" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> All services
      </Link>
      <ImagePlaceholder label={`${service.name} · banner photo`} src={service.image} alt={service.name} className="aspect-[21/9] w-full rounded-card" />
      <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary"><ServiceIcon slug={service.slug} className="h-7 w-7" strokeWidth={1.5} /></span>
          <h1 className="mt-5 text-3xl font-bold">{service.name}</h1>
          <p className="mt-3 max-w-2xl text-ink-muted">{service.description}</p>
          <h2 className="mt-8 font-semibold">What we take care of</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{h}</li>
            ))}
          </ul>
          <h2 className="mt-8 font-semibold">From our past events</h2>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => <ImagePlaceholder key={n} label={`Photo ${n}`} className="aspect-square w-full rounded-control" />)}
          </div>
        </div>
        <aside className="card space-y-4 p-6 lg:sticky lg:top-28">
          <p className="text-sm text-ink-muted">Starts from</p>
          <p className="text-2xl font-bold">{formatMoney(service.starting_price)}</p>
          <p className="text-xs text-ink-muted">Final price depends on the date, venue and guest count. You get an itemised quote after we talk.</p>
          <Button to={`/book?service=${service.slug}`} className="w-full">Book this service</Button>
          <a href={`tel:+91${store.phones[0].replace(/\D/g, '')}`} className="flex items-center justify-center gap-2 text-sm font-semibold hover:text-primary">
            <Phone className="h-4 w-4" /> Call {store.phones[0]}
          </a>
        </aside>
      </div>
      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">Related services</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">{related.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
        </section>
      )}
    </div>
  );
}
