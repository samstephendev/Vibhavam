import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatMoney } from '../../../lib/money';
import type { EventService } from '../../../lib/types';
import ImagePlaceholder from '../../../components/ImagePlaceholder';
import ServiceIcon from './ServiceIcon';

export default function ServiceCard({ service, showPrice = false }: { service: EventService; showPrice?: boolean }) {
  return (
    <Link to={`/services/${service.slug}`} className="card group flex flex-col overflow-hidden transition hover:border-primary hover:shadow-soft">
      <div className="relative">
        <ImagePlaceholder label={`${service.name} photo`} src={service.image} alt={service.name} className="aspect-[4/3] w-full transition duration-300 group-hover:scale-[1.02]" />
        <span className="absolute -bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full border-4 border-surface bg-primary text-white">
          <ServiceIcon slug={service.slug} className="h-5 w-5" strokeWidth={1.75} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-8">
      <h3 className="font-semibold">{service.name}</h3>
      <p className="mt-1 flex-1 text-sm text-ink-muted">{service.summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        {showPrice ? <span className="text-ink-muted">From <span className="font-semibold text-ink">{formatMoney(service.starting_price)}</span></span> : <span />}
        <ArrowRight className="h-4 w-4 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      </div>
    </Link>
  );
}

export function ServiceCardSkeleton() {
  return <div className="card h-80 animate-pulse bg-line/40" />;
}
