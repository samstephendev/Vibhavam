import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatMoney } from '../../../lib/money';
import type { EventService } from '../../../lib/types';
import ServiceIcon from './ServiceIcon';

export default function ServiceCard({ service, showPrice = false }: { service: EventService; showPrice?: boolean }) {
  return (
    <Link to={`/services/${service.slug}`} className="card group flex flex-col p-5 transition hover:border-primary hover:shadow-soft">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
        <ServiceIcon slug={service.slug} className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <h3 className="mt-4 font-semibold">{service.name}</h3>
      <p className="mt-1 flex-1 text-sm text-ink-muted">{service.summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        {showPrice ? <span className="text-ink-muted">From <span className="font-semibold text-ink">{formatMoney(service.starting_price)}</span></span> : <span />}
        <ArrowRight className="h-4 w-4 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
    </Link>
  );
}

export function ServiceCardSkeleton() {
  return <div className="card h-48 animate-pulse bg-line/40" />;
}
