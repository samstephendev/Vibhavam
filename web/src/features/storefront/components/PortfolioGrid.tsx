import { MapPin } from 'lucide-react';
import { useState } from 'react';
import ImagePlaceholder from '../../../components/ImagePlaceholder';
import { pastEvents, portfolioCategories } from '../../../lib/mock/pastEvents';
import type { PortfolioCategory } from '../../../lib/types';

/** Past events with filter tabs. `limit` shows only the first few (home page). */
export default function PortfolioGrid({ limit }: { limit?: number }) {
  const [tab, setTab] = useState<PortfolioCategory | 'all'>('all');
  const list = pastEvents.filter((e) => tab === 'all' || e.category === tab).slice(0, limit);
  const tabs = [{ key: 'all' as const, label: 'All' }, ...portfolioCategories];

  return (
    <div>
      <div role="tablist" aria-label="Filter events" className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`h-9 shrink-0 rounded-full border px-4 text-sm font-medium transition ${
              tab === t.key ? 'border-primary bg-primary text-white' : 'border-line bg-surface hover:border-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e) => (
          <li key={e.id} className="card group relative flex flex-col overflow-hidden transition hover:border-primary">
            <ImagePlaceholder label={`${e.kind} photo`} src={e.image} alt={e.title} className="aspect-video w-full" />
            <div className="flex flex-1 flex-col p-5">
            <span className="w-fit rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary dark:text-red-300">{e.kind}</span>
            <h3 className="mt-3 font-semibold">{e.title}</h3>
            {e.note && <p className="mt-1 text-sm text-ink-muted">{e.note}</p>}
            <p className="mt-auto flex items-center gap-1 pt-4 text-xs text-ink-muted"><MapPin className="h-3.5 w-3.5" /> {e.place}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
