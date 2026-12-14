import { Award, Mail, MapPin, Phone } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import { resolveImagePath } from '../lib/assets';

interface FooterProps {
  onOpenQuote: (finishId?: string) => void;
}

export function Footer({ onOpenQuote }: FooterProps): React.JSX.Element {
  const { business, serviceAreas } = TPR_CATALOG;

  return (
    <footer className="border-t border-border-dark bg-canvas-dark pt-16 pb-24 text-ink-muted-dark md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="shrink-0 rounded-xl bg-surface-light p-2">
                <img
                  src={resolveImagePath('tpr-logo.png')}
                  alt="TPR Concrete Coatings swirl emblem"
                  width={48}
                  height={40}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="font-display text-2xl font-bold tracking-wide text-ink-on-dark uppercase">
                TPR Concrete Coatings
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted-dark">
              {business.teamHighlight} High-build 2-day epoxy and polyaspartic floor systems backed
              by our 15-year warranty.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-md bg-royal px-3.5 py-1.5 text-xs font-bold text-white">
              <Award className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span>Veteran-Owned • Locally Operated in Central PA</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider text-ink-on-dark uppercase">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={business.phoneHref}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-ink-on-dark transition-colors hover:text-royal-ink-dark"
                >
                  <Phone className="h-4 w-4 text-royal-ink-dark" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{business.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-ink-muted-dark transition-colors hover:text-ink-on-dark"
                >
                  <Mail className="h-4 w-4 text-royal-ink-dark" aria-hidden="true" />
                  <span>{business.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-muted-dark">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-ink-dark" aria-hidden="true" />
                <span>
                  {business.streetAddress}
                  <br />
                  {business.city}, {business.state} {business.postalCode}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-ink-on-dark uppercase">
              Service Footprint
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink-muted-dark">
              {serviceAreas.map((area) => (
                <li key={area.id}>{area.city}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-dark"
            >
              Get a Free Quote
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border-dark pt-6 text-xs text-ink-muted-dark sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} TPR Concrete Coatings. Hummelstown &amp; Hershey, PA.</p>
          <p>Showcase demo concept — ready to swap with custom TPR project photography on launch.</p>
        </div>
      </div>
    </footer>
  );
}
