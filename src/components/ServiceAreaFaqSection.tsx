import { useState } from 'react';
import { ChevronDown, MapPin, Navigation } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import type { ServiceArea } from '../schemas/catalog';

interface ServiceAreaFaqSectionProps {
  onOpenQuote: (finishId?: string) => void;
}

export function ServiceAreaFaqSection({
  onOpenQuote,
}: ServiceAreaFaqSectionProps): React.JSX.Element {
  const serviceAreas = TPR_CATALOG.serviceAreas;
  const faqs = TPR_CATALOG.faqs;
  const fallbackArea = serviceAreas[0];

  const [selectedAreaId, setSelectedAreaId] = useState<string>(fallbackArea?.id ?? 'hershey');
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? 'faq-1-vs-2-day');

  const activeArea: ServiceArea | undefined =
    serviceAreas.find((area) => area.id === selectedAreaId) ?? fallbackArea;

  return (
    <section id="faq" className="bg-canvas-light py-20 text-ink-on-light sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-light uppercase">
              Proudly Serving Hershey, Hummelstown &amp; Harrisburg.
            </h2>
            <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-ink-muted-light">
              Select your community to see typical local concrete projects and drive times from
              our Hummelstown home base.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {serviceAreas.map((area) => {
                const isSelected = area.id === activeArea?.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedAreaId(area.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                      isSelected
                        ? 'border-royal bg-royal text-white'
                        : 'border-border-light bg-surface-light text-ink-on-light hover:border-royal-ink-light'
                    }`}
                  >
                    {area.city.replace(', PA', '')}
                  </button>
                );
              })}
            </div>

            {activeArea && (
              <div className="mt-6 rounded-2xl border border-border-light bg-surface-light p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-royal-ink-light" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink-on-light uppercase">
                      {activeArea.city}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-elevated-light px-3 py-1 text-xs font-semibold text-ink-on-light">
                    <Navigation className="h-3 w-3 text-brand-ink-light" aria-hidden="true" />
                    {activeArea.driveTime}
                  </span>
                </div>

                <p className="mt-2 text-xs font-semibold tabular-nums text-ink-muted-light">
                  {activeArea.county} • ZIPs: {activeArea.zipCodes.join(', ')}
                </p>

                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-muted-light">
                  {activeArea.localFocus}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeArea.popularProjects.map((project) => (
                    <span
                      key={project}
                      className="rounded-md border border-border-light bg-canvas-light px-2.5 py-1 text-xs font-semibold text-ink-on-light"
                    >
                      {project}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="mt-5 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-light"
                >
                  Check Availability in {activeArea.city.replace(', PA', '')}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-light uppercase">
              Straight Answers Before You Hire
            </h2>

            <div className="mt-6 space-y-3">
              {faqs.map((faq) => {
                const isOpen = faq.id === openFaqId;
                const triggerId = `faq-trigger-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-xl border border-border-light bg-surface-light"
                  >
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-elevated-light/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    >
                      <span className="font-display text-xl font-bold tracking-tight text-ink-on-light">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-ink-muted-light transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-royal-ink-light' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="border-t border-border-light px-5 pt-3.5 pb-5 text-base leading-relaxed text-ink-muted-light"
                      >
                        <p className="max-w-[65ch]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
