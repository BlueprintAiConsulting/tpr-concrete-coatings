import { useState } from 'react';
import { ArrowRight, Check, Layers, Shield, Sun } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import { resolveImagePath } from '../lib/assets';
import type { FinishBlend } from '../schemas/catalog';

interface FinishStudioProps {
  onQuoteWithFinish: (finishId: string) => void;
}

export function FinishStudio({ onQuoteWithFinish }: FinishStudioProps): React.JSX.Element {
  const finishes = TPR_CATALOG.finishes;
  const fallbackFinish = finishes[0];
  const [selectedId, setSelectedId] = useState<string>(fallbackFinish?.id ?? 'obsidian-granite');

  const activeFinish: FinishBlend | undefined =
    finishes.find((item) => item.id === selectedId) ?? fallbackFinish;

  if (!activeFinish) {
    return <></>;
  }

  return (
    <section
      id="finishes"
      className="border-y border-border-light bg-surface-light py-20 text-ink-on-light sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-light uppercase">
              Signature Flake &amp; Seal Studio.
            </h2>
          </div>
          <p className="max-w-[52ch] text-base leading-relaxed text-ink-muted-light">
            Select a finish blend to inspect crisp macro texture, UV rating, and slip profile—then
            lock it straight into your free on-site estimate request.
          </p>
        </div>

        <div
          role="region"
          aria-label="Finish Swatch Selector"
          className="mt-8 flex snap-x gap-2.5 overflow-x-auto pb-2 lg:hidden"
        >
          {finishes.map((finish) => {
            const isSelected = finish.id === activeFinish.id;
            return (
              <button
                key={finish.id}
                type="button"
                onClick={() => setSelectedId(finish.id)}
                aria-pressed={isSelected}
                className={`flex min-h-[56px] shrink-0 snap-start cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                  isSelected
                    ? 'border-royal bg-canvas-light'
                    : 'border-border-light bg-surface-light hover:border-ink-muted-light'
                }`}
              >
                <img
                  src={resolveImagePath(finish.imageFile)}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-lg border border-border-light object-cover"
                />
                <div className="max-w-[140px]">
                  <span className="block font-display text-base leading-tight font-bold text-ink-on-light uppercase">
                    {finish.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-royal-ink-light">
                    {finish.systemCategory}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border-light bg-canvas-light">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-elevated-light">
                <img
                  key={activeFinish.id}
                  src={resolveImagePath(activeFinish.imageFile)}
                  alt={`${activeFinish.name} concrete floor coating macro texture sample`}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="animate-finish-swap h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border-light pb-4">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-royal-ink-light uppercase">
                      {activeFinish.systemCategory}
                    </p>
                    <h3 className="mt-1 font-display text-sub-display font-bold tracking-tight text-ink-on-light uppercase">
                      {activeFinish.name}
                    </h3>
                  </div>
                  <span className="rounded-md border border-border-light bg-surface-light px-3 py-1.5 text-xs font-semibold text-ink-muted-light">
                    Physical Samples Brought On-Site
                  </span>
                </div>

                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-on-light">
                  {activeFinish.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border-light pt-6 sm:grid-cols-3">
                  <div className="flex items-start gap-2.5">
                    <Sun
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal-ink-light"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold text-ink-muted-light uppercase">
                        UV Rating
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-ink-on-light">
                        {activeFinish.uvStability}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Shield
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal-ink-light"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold text-ink-muted-light uppercase">
                        Grip &amp; Safety
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-ink-on-light">
                        {activeFinish.slipResistance}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Layers
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal-ink-light"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold text-ink-muted-light uppercase">
                        Return to Service
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-ink-on-light">
                        {activeFinish.turnaround}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-light pt-6">
                  <div className="flex flex-wrap gap-2">
                    {activeFinish.bestFor.map((useCase) => (
                      <span
                        key={useCase}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border-light bg-surface-light px-3 py-1 text-xs font-semibold text-ink-on-light"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-brand-ink-light"
                          aria-hidden="true"
                        />
                        {useCase}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuoteWithFinish(activeFinish.id)}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-light"
                  >
                    <span>Quote My Floor in {activeFinish.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden gap-3 lg:col-span-5 lg:grid lg:grid-cols-1">
            {finishes.map((finish) => {
              const isSelected = finish.id === activeFinish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setSelectedId(finish.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[84px] cursor-pointer items-center gap-4 rounded-xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                    isSelected
                      ? 'border-royal bg-canvas-light'
                      : 'border-border-light bg-surface-light hover:border-ink-muted-light hover:bg-canvas-light'
                  }`}
                >
                  <img
                    src={resolveImagePath(finish.imageFile)}
                    alt={`${finish.name} texture swatch`}
                    width={160}
                    height={160}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-lg border border-border-light object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xl leading-tight font-bold tracking-wide text-ink-on-light uppercase">
                        {finish.name}
                      </span>
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-border-light"
                        style={{ backgroundColor: finish.accentHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-royal-ink-light">
                      {finish.systemCategory}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-muted-light">
                      {finish.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
