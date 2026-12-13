import Button from '../../../components/Button';
import Organisations from '../components/Organisations';
import PortfolioGrid from '../components/PortfolioGrid';

export default function PortfolioPage() {
  return (
    <div className="container-page space-y-12 py-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Portfolio</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Events we are proud of</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
          Conferences, inaugurations, exhibitions and public functions, alongside hundreds of weddings and family celebrations.
        </p>
      </header>
      <PortfolioGrid />
      <Organisations />
      <div className="text-center"><Button to="/book">Plan your event with us</Button></div>
    </div>
  );
}
