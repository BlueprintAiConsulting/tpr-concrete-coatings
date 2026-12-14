import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import { resolveImagePath } from '../lib/assets';

interface ApplicationsSectionProps {
  onOpenQuote: (finishId?: string) => void;
}

export function ApplicationsSection({ onOpenQuote }: ApplicationsSectionProps): React.JSX.Element {
  const [featuredApp, ...secondaryApps] = TPR_CATALOG.applications;

  return (
    <section
      id="applications"
      className="border-t border-border-light bg-surface-light py-20 text-ink-on-light sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-light uppercase">
              Every Slab Protected. Built to Showroom Standards.
            </h2>
          </div>
          <p className="max-w-[46ch] text-base text-ink-muted-light">
            From residential garages and entry steps in Hershey to high-traffic commercial floors
            and restaurant kitchens across Harrisburg.
          </p>
        </div>

        {featuredApp && (
          <article className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-border-light bg-canvas-light lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto">
              <img
                src={resolveImagePath(featuredApp.imageFile)}
                alt={`${featuredApp.title} coated by TPR Concrete Coatings`}
                width={1152}
                height={864}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-md bg-royal px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                {featuredApp.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-brand-ink-light uppercase">
                {featuredApp.systemUsed}
              </p>
              <h3 className="mt-2 font-display text-sub-display font-bold tracking-tight text-ink-on-light uppercase">
                {featuredApp.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-ink-muted-light">
                {featuredApp.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border-light pt-5">
                {featuredApp.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink-on-light"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal-ink-light"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryApps.map((app) => (
            <article
              key={app.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border-light bg-canvas-light"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={resolveImagePath(app.imageFile)}
                  alt={`${app.title} coated by TPR Concrete Coatings`}
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-md bg-royal px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                  {app.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-bold tracking-wider text-brand-ink-light uppercase">
                  {app.systemUsed}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-on-light uppercase">
                  {app.title}
                </h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-muted-light">
                  {app.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border-light pt-4">
                  {app.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-ink-on-light">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal-ink-light"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-royal p-7 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md bg-surface-light px-3.5 py-1.5 text-xs font-bold tracking-wider text-ink-on-light uppercase">
                <ShieldCheck className="h-4 w-4 text-brand-ink-light" aria-hidden="true" />
                <span>Plain-English 15-Year Warranty</span>
              </div>
              <h3 className="mt-4 font-display text-sub-display font-extrabold tracking-tight text-white uppercase">
                Backed Against Peeling, Blistering &amp; Hot-Tire Pickup.
              </h3>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-white/95">
                Every residential garage and basement installation carries our straightforward
                15-year adhesion warranty—plus Mark Tretter&apos;s personal commitment from
                Hummelstown, PA. No out-of-state call centers or fine-print dodges.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-surface-light px-6 py-3.5 text-sm font-bold text-ink-on-light transition-colors duration-200 hover:bg-canvas-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Schedule Free Slab Inspection</span>
              <ArrowUpRight className="h-4 w-4 text-brand-ink-light" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
