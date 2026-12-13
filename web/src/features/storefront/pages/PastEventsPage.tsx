import { Landmark, MapPin } from 'lucide-react';
import Button from '../../../components/Button';
import { pastEvents } from '../../../lib/mock/pastEvents';

export default function PastEventsPage() {
  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Past events</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
        Some of the conferences, inaugurations, exhibitions and public functions we have organised, alongside hundreds of weddings.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pastEvents.map((e) => (
          <li key={e.id} className="card flex flex-col p-5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary dark:text-red-300">
              <Landmark className="h-3.5 w-3.5" /> {e.kind}
            </span>
            <h2 className="mt-3 font-semibold">{e.title}</h2>
            {e.note && <p className="mt-1 text-sm text-ink-muted">{e.note}</p>}
            <p className="mt-auto flex items-center gap-1 pt-4 text-xs text-ink-muted"><MapPin className="h-3.5 w-3.5" /> {e.place}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Button to="/book">Plan your event with us</Button>
      </div>
    </div>
  );
}
