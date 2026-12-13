import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm';
import { store } from '../data/store';

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Vaibhavam Event Architects, ${store.address}`)}`;

export default function ContactPage() {
  return (
    <div className="container-page grid gap-8 py-8 lg:grid-cols-[1fr_380px] lg:items-start">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Let's plan your event</h1>
        <p className="mt-2 text-sm text-ink-muted">Send a quick enquiry and we will call you back. For full details, use <Link to="/book" className="font-semibold text-primary hover:underline">Book an event</Link>.</p>
        <div className="card mt-6 p-5 sm:p-8"><EnquiryForm /></div>
      </div>
      <aside className="card space-y-5 p-6 lg:sticky lg:top-28">
        {store.phones.map((p) => (
          <a key={p} href={`tel:+91${p.replace(/\D/g, '')}`} className="flex gap-3 text-sm hover:text-primary"><Phone className="h-5 w-5 shrink-0 text-primary" /><span className="font-semibold">{p}</span></a>
        ))}
        <a href={`mailto:${store.email}`} className="flex gap-3 text-sm hover:text-primary"><Mail className="h-5 w-5 shrink-0 text-primary" /><span className="break-all">{store.email}</span></a>
        <div className="flex gap-3 text-sm"><MapPin className="h-5 w-5 shrink-0 text-primary" /><div><p>{store.address}</p><a href={mapUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block font-semibold text-primary hover:underline">Open in Google Maps</a></div></div>
        <div className="flex gap-3 text-sm text-ink-muted"><Clock className="h-5 w-5 shrink-0 text-primary" />We reply within one working day.</div>
      </aside>
    </div>
  );
}
