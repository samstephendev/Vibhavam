import { Mail, MapPin, Phone } from 'lucide-react';
import Button from '../../../components/Button';
import ImagePlaceholder from '../../../components/ImagePlaceholder';
import SisterCompanies from '../components/SisterCompanies';
import { store } from '../data/store';

export default function AboutPage() {
  return (
    <div className="container-page space-y-12 py-8">
      <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">About Vaibhavam</h1>
          <div className="mt-4 space-y-4 text-ink-muted">
            <p>
              Yes Yes Media started in 2005 to organise the unorganised business of wedding decoration and events, then run mostly by
              mandap owners and small tent operators. We brought in professional planning, innovative designs and new ideas.
            </p>
            <p>
              We started with two people. Today Vaibhavam Event Architects has more than 10 full-time staff and over 100 contract
              crew, and runs weddings, exhibitions, conferences, religious meetings, government functions and corporate events.
            </p>
            <p className="font-medium text-ink">Customer satisfaction is our first principle.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <ImagePlaceholder label="Team photo" className="col-span-2 aspect-video w-full rounded-card" />
          <ImagePlaceholder label="Office photo" className="aspect-square w-full rounded-card" />
          <ImagePlaceholder label="Crew at work" className="aspect-square w-full rounded-card" />
        </div>
      </section>

      {/* Leadership */}
      <section className="card grid overflow-hidden sm:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr]">
        <img
          src="/images/team/ceo-g-jeyakumar.jpg"
          alt="G. Jeyakumar, Founder and CEO of Vaibhavam Event Architects"
          width={600}
          height={764}
          loading="lazy"
          className="aspect-[3/4] h-full w-full object-cover object-top"
        />
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Leadership</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">G. Jeyakumar</h2>
          <p className="mt-1 text-sm font-medium text-ink-muted">Founder &amp; Chief Executive Officer</p>
          <p className="mt-5 max-w-xl text-ink-muted">
            G. Jeyakumar founded Yes Yes Media in 2005 and leads Vaibhavam Event Architects. Under him the company has grown from a two-person team in
            2005 to more than 10 full-time staff and 100+ crew, running weddings, conferences, exhibitions and state functions across
            Tamil Nadu.
          </p>
          <div className="mt-6"><Button to="/contact" variant="outline">Talk to our team</Button></div>
        </div>
      </section>

      <SisterCompanies />

      <section className="card grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
        <div className="flex gap-3 text-sm"><Phone className="h-5 w-5 shrink-0 text-primary" /><div><p className="font-semibold">Call</p><p className="text-ink-muted">{store.phones.join(' · ')}</p></div></div>
        <div className="flex gap-3 text-sm"><Mail className="h-5 w-5 shrink-0 text-primary" /><div><p className="font-semibold">Email</p><p className="break-all text-ink-muted">{store.email}</p></div></div>
        <div className="flex gap-3 text-sm"><MapPin className="h-5 w-5 shrink-0 text-primary" /><div><p className="font-semibold">Office</p><p className="text-ink-muted">{store.address}</p></div></div>
        <div className="sm:col-span-3"><Button to="/book">Book an event</Button></div>
      </section>
    </div>
  );
}
