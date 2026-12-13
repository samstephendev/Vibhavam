import { organisations } from '../../../lib/mock/pastEvents';

/** Names of organisations we have worked with, as a simple text wall (no logos yet). */
export default function Organisations() {
  return (
    <section>
      <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-ink-muted">Trusted by</h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {organisations.map((o) => (
          <li key={o} className="flex h-16 items-center justify-center rounded-control border border-line bg-surface px-3 text-center text-sm font-semibold text-ink-muted">
            {o}
          </li>
        ))}
      </ul>
    </section>
  );
}
