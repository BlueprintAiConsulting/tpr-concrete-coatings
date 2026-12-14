import { useState } from 'react';
import { MoveHorizontal, ShieldAlert, Sparkles, Wrench } from 'lucide-react';
import { resolveImagePath } from '../lib/assets';

export function BeforeAfterShowcase(): React.JSX.Element {
  const [sliderPosition, setSliderPosition] = useState<number>(52);

  return (
    <section id="transformations" className="bg-canvas-dark py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-dark uppercase">
              From Road-Salt Pitting to Showroom Finish.
            </h2>
          </div>
          <p className="max-w-[52ch] text-base leading-[1.62] tracking-[0.01em] text-ink-muted-dark">
            Drag or use arrow keys across the garage slab to see how mechanical diamond grinding,
            polyurea spall repair, and full-broadcast polyaspartic flake erase years of PA winter
            damage.
          </p>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-2xl border border-border-dark bg-surface-dark">
          <div className="relative aspect-[16/9] w-full select-none">
            <img
              src={resolveImagePath('after-concrete.webp')}
              alt="Garage floor transformed with seamless high-gloss charcoal slate polyaspartic flake coating"
              width={1280}
              height={720}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={resolveImagePath('before-concrete.webp')}
                alt="Weathered residential concrete garage slab with winter road-salt pitting and hairline cracks"
                width={1280}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="pointer-events-none absolute top-3 left-3 rounded-md border border-border-dark bg-canvas-dark px-2.5 py-1 text-xs font-semibold tracking-wider text-ink-on-dark uppercase sm:top-4 sm:left-4 sm:px-3.5 sm:py-1.5">
              Before<span className="hidden sm:inline"> • Pitted Bare Concrete</span>
            </span>
            <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-royal px-2.5 py-1 text-xs font-semibold tracking-wider text-white uppercase sm:top-4 sm:right-4 sm:px-3.5 sm:py-1.5">
              After<span className="hidden sm:inline"> • TPR Polyaspartic Flake</span>
            </span>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPosition}
              onChange={(event) => setSliderPosition(Number(event.target.value))}
              aria-label="Compare before bare concrete and after TPR coated garage floor"
              aria-valuetext={`${sliderPosition}% before bare concrete, ${100 - sliderPosition}% coated floor`}
              className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 bg-ink-on-dark transition-transform duration-150 peer-focus-visible:w-1 peer-focus-visible:bg-white peer-focus-visible:[&>div]:scale-110 peer-focus-visible:[&>div]:ring-4 peer-focus-visible:[&>div]:ring-white peer-focus-visible:[&>div]:ring-offset-4 peer-focus-visible:[&>div]:ring-offset-canvas-dark"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink-on-dark bg-brand text-white shadow-xl transition-transform duration-150">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 divide-y divide-border-dark border-y border-border-dark md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-5 md:pr-6 md:py-6">
            <div className="flex items-center gap-2.5 text-ink-on-dark">
              <ShieldAlert className="h-5 w-5 shrink-0 text-brand-ink-dark" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold tracking-wide uppercase">
                Stops Freeze-Thaw Spalling
              </h3>
            </div>
            <p className="mt-2 max-w-[44ch] text-sm leading-[1.6] text-ink-muted-dark">
              Seals porous concrete completely so liquid road brine and winter meltwater never
              penetrate or flake the slab surface.
            </p>
          </div>
          <div className="py-5 md:px-6 md:py-6">
            <div className="flex items-center gap-2.5 text-ink-on-dark">
              <Wrench className="h-5 w-5 shrink-0 text-royal-ink-dark" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold tracking-wide uppercase">
                Full Crack &amp; Pit Rebuild
              </h3>
            </div>
            <p className="mt-2 max-w-[44ch] text-sm leading-[1.6] text-ink-muted-dark">
              Every hairline crack and salt divot is chased, filled with rapid-cure polyurea mender,
              and ground flush before coating.
            </p>
          </div>
          <div className="py-5 md:pl-6 md:py-6">
            <div className="flex items-center gap-2.5 text-ink-on-dark">
              <Sparkles className="h-5 w-5 shrink-0 text-brand-ink-dark" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold tracking-wide uppercase">
                Zero Hot-Tire Pickup
              </h3>
            </div>
            <p className="mt-2 max-w-[44ch] text-sm leading-[1.6] text-ink-muted-dark">
              Unlike big-box DIY paint that blisters under warm summer tires, our industrial
              polyaspartic topcoat stays rock-solid.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
