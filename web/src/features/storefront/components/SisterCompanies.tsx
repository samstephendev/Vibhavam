import { sisterCompanies } from '../../../lib/mock/pastEvents';

export default function SisterCompanies() {
  return (
    <section>
      <h2 className="text-xl font-bold sm:text-2xl">Our sister companies</h2>
      <p className="mt-1 text-sm text-ink-muted">For flowers, wedding products and décor, our sister companies, all part of Yes Yes Media, have you covered.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {sisterCompanies.map((c) => (
          <div key={c.name} className="card p-5">
            <div className="flex h-20 items-center justify-center rounded-control bg-white px-4">
              <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="max-h-16 max-w-full object-contain" />
            </div>
            <h3 className="mt-4 font-semibold">{c.name}</h3>
            <p className="text-xs font-medium text-primary">{c.tagline}</p>
            <p className="mt-1 text-sm text-ink-muted">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
