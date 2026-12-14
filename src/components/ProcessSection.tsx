import { CheckCircle2, Minus, XCircle } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import { resolveImagePath } from '../lib/assets';

const COMPARISON_ROWS = [
  {
    feature: 'Surface Preparation',
    tpr: 'Planetary CSP-2/3 diamond grinding + HEPA vacuum',
    oneDay: 'Quick surface pass or light grind',
    diy: 'Acid wash only (poor concrete pore opening)',
  },
  {
    feature: 'Base Coat Adhesion',
    tpr: '100% solids deep-wicking epoxy moisture barrier',
    oneDay: 'Thin polyurea flash-cures before soaking in',
    diy: 'Water-based 40% solids paint',
  },
  {
    feature: 'PA Road-Salt & Hot Tires',
    tpr: 'Zero hot-tire lift, impervious to winter brine',
    oneDay: 'Vulnerable if slab moisture vapor rises',
    diy: 'Peels under hot tires within 6–18 months',
  },
  {
    feature: 'Written Protection',
    tpr: '15-Year Local Warranty (Mark Tretter)',
    oneDay: 'Fine-print moisture exclusions',
    diy: 'Zero coverage',
  },
] as const;

export function ProcessSection(): React.JSX.Element {
  return (
    <section id="process" className="bg-canvas-light py-20 text-ink-on-light sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-light uppercase">
              Why Our 2-Day Deep-Bond Outlasts Rushed 1-Day Floors.
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-muted-light">
              Fast-cure 1-day franchises rush in and out before their coating can anchor deep into
              aged Pennsylvania concrete. Taking two intentional days allows our 100% solids epoxy
              base to penetrate deep into diamond-ground pores before sealing it under an
              industrial polyaspartic topcoat.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border-light bg-surface-light">
              <img
                src={resolveImagePath('process-grinding.webp')}
                alt="Planetary concrete diamond grinder with HEPA dust extraction preparing a Central PA garage slab"
                width={1152}
                height={864}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-border-light px-5 py-3.5 text-xs">
                <span className="font-semibold text-ink-on-light">
                  Industrial HEPA Diamond Grinding
                </span>
                <span className="font-bold text-royal-ink-light uppercase">
                  99% Dust-Free Prep
                </span>
              </div>
            </div>
          </div>

          <ol className="divide-y divide-border-light border-y border-border-light lg:col-span-7">
            {TPR_CATALOG.processSteps.map((step) => (
              <li key={step.stepNumber} className="py-6 sm:py-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-royal font-display text-lg font-bold tabular-nums text-white">
                      {step.stepNumber}
                    </span>
                    <span className="text-xs font-bold tracking-wider text-brand-ink-light uppercase">
                      {step.dayLabel}
                    </span>
                  </div>
                  <span className="rounded-md border border-border-light bg-surface-light px-3 py-1 text-xs font-semibold text-ink-muted-light">
                    {step.specBadge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-on-light uppercase">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-base leading-relaxed text-ink-muted-light">
                  {step.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-border-light bg-surface-light">
          <div className="border-b border-border-light px-6 py-5">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink-on-light uppercase">
              How TPR Stacks Up Against Alternatives
            </h3>
          </div>

          <div className="divide-y divide-border-light md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="space-y-3 p-5">
                <h4 className="font-display text-lg font-bold tracking-wide text-ink-on-light uppercase">
                  {row.feature}
                </h4>
                <div className="rounded-xl bg-elevated-light p-3.5">
                  <span className="block text-[11px] font-bold tracking-wider text-royal-ink-light uppercase">
                    TPR 2-Day Deep-Bond
                  </span>
                  <span className="mt-1 inline-flex items-start gap-2 text-sm font-semibold text-ink-on-light">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink-light"
                      aria-hidden="true"
                    />
                    <span>{row.tpr}</span>
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 text-sm text-ink-muted-light">
                  <div className="flex items-start gap-2">
                    <Minus
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted-light"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-ink-on-light">1-Day Franchises: </span>
                      {row.oneDay}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted-light"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-ink-on-light">DIY Kits: </span>
                      {row.diy}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-elevated-light text-xs font-bold tracking-wider text-ink-muted-light uppercase">
                <tr>
                  <th className="px-6 py-3.5">Performance Factor</th>
                  <th className="bg-royal px-6 py-3.5 text-white">TPR 2-Day Deep-Bond</th>
                  <th className="px-6 py-3.5">Rushed 1-Day Franchises</th>
                  <th className="px-6 py-3.5">Big-Box DIY Kits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="px-6 py-4 font-semibold text-ink-on-light">{row.feature}</td>
                    <td className="bg-elevated-light/60 px-6 py-4 font-semibold text-ink-on-light">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink-light"
                          aria-hidden="true"
                        />
                        <span>{row.tpr}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-ink-muted-light">
                      <span className="inline-flex items-start gap-2">
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted-light"
                          aria-hidden="true"
                        />
                        <span>{row.oneDay}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-ink-muted-light">
                      <span className="inline-flex items-start gap-2">
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted-light"
                          aria-hidden="true"
                        />
                        <span>{row.diy}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
