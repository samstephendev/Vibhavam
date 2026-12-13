import { sisterCompanies } from '../../../lib/mock/pastEvents';

export default function SisterCompanies() {
  return (
    <section>
      <h2 className="text-xl font-bold sm:text-2xl">Our sister companies</h2>
      <p className="mt-1 text-sm text-ink-muted">For flowers, wedding products and décor, our sister companies have you covered.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {sisterCompanies.map((c) => (
          <div key={c.name} className="card p-5">
            <h3 className="font-semibold">{c.name}</h3>
            <p className="mt-1 text-sm text-ink-muted">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
