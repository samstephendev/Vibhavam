import { useMockLoading } from '../../../lib/useMockLoading';
import { serviceGroups } from '../../../lib/mock/services';
import { useServices } from '../../../lib/mock/useMockData';
import ServiceCard, { ServiceCardSkeleton } from '../components/ServiceCard';

export default function ServicesPage() {
  const loading = useMockLoading();
  const [services] = useServices();
  const active = services.filter((s) => s.is_active);

  return (
    <div className="container-page space-y-12 py-8">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">Our services</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
          From a family wedding to a state function, we design, set up and run the whole event. Pick a service to see what is included.
        </p>
      </header>
      {serviceGroups.map((g) => {
        const list = active.filter((s) => s.group === g.key);
        if (!loading && list.length === 0) return null;
        return (
          <section key={g.key}>
            <h2 className="text-lg font-semibold">{g.label}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {loading ? Array.from({ length: 3 }, (_, i) => <ServiceCardSkeleton key={i} />) : list.map((s) => <ServiceCard key={s.id} service={s} showPrice />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
