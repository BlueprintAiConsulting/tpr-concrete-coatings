import { Award, MapPin, ShieldCheck, Star } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';

export function ReviewsSection(): React.JSX.Element {
  const { business, reviews } = TPR_CATALOG;
  const [leadReview, ...otherReviews] = reviews;

  return (
    <section id="reviews" className="bg-canvas-dark py-20 text-ink-on-dark sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-section-display font-bold tracking-tight text-ink-on-dark uppercase">
              5.0 Stars Across{' '}
              <span className="tabular-nums text-brand-ink-dark">
                {business.googleReviewCount}
              </span>{' '}
              Central PA Homeowners.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-[1.62] tracking-[0.01em] text-ink-muted-dark">
              {business.teamHighlight} From your initial driveway walk-through with Mark to final
              polyaspartic topcoat inspection, your floor gets veteran-owned discipline.
            </p>

            <div className="mt-8 rounded-2xl border border-border-dark bg-surface-dark p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold tabular-nums text-ink-on-dark">
                  {business.googleRating}
                </span>
                <span className="text-sm font-semibold text-ink-muted-dark">/ 5.0 Google Rating</span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-star" aria-label="5 out of 5 stars">
                <Star className="h-5 w-5 fill-star" aria-hidden="true" />
                <Star className="h-5 w-5 fill-star" aria-hidden="true" />
                <Star className="h-5 w-5 fill-star" aria-hidden="true" />
                <Star className="h-5 w-5 fill-star" aria-hidden="true" />
                <Star className="h-5 w-5 fill-star" aria-hidden="true" />
              </div>
              <p className="mt-2 text-xs text-ink-muted-dark">
                Based on {business.googleReviewCount} verified local reviews across Dauphin, Lebanon,
                and Cumberland counties
              </p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-border-dark pt-5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-royal px-3 py-1.5 text-xs font-bold text-white">
                  <Award className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  Veteran-Owned
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border-dark bg-canvas-dark px-3 py-1.5 text-xs font-semibold text-ink-on-dark">
                  <ShieldCheck className="h-3.5 w-3.5 text-royal-ink-dark" aria-hidden="true" />
                  Zero Subcontractors
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {leadReview && (
              <article className="rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-star" aria-label="5 out of 5 stars">
                    <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-ink-muted-dark">
                    {leadReview.dateLabel}
                  </span>
                </div>
                <blockquote className="mt-5 max-w-[58ch] text-lg leading-[1.6] font-medium text-ink-on-dark sm:text-xl">
                  &ldquo;{leadReview.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border-dark pt-4">
                  <p className="font-display text-lg font-bold tracking-wide text-ink-on-dark uppercase">
                    {leadReview.reviewer}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted-dark">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-royal-ink-dark" aria-hidden="true" />
                      {leadReview.location}
                    </span>
                    <span className="font-semibold text-ink-on-dark/80">
                      {leadReview.projectType}
                    </span>
                  </div>
                </div>
              </article>
            )}

            <div className="divide-y divide-border-dark border-y border-border-dark">
              {otherReviews.map((review) => (
                <article key={review.id} className="py-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-star" aria-label="5 out of 5 stars">
                      <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                      <Star className="h-4 w-4 fill-star" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-ink-muted-dark">{review.dateLabel}</span>
                  </div>
                  <blockquote className="mt-3 max-w-[62ch] text-base leading-[1.62] tracking-[0.01em] text-ink-on-dark/90">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted-dark">
                    <span className="font-display text-base font-bold tracking-wide text-ink-on-dark uppercase">
                      {review.reviewer}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-royal-ink-dark" aria-hidden="true" />
                        {review.location}
                      </span>
                      <span className="font-semibold text-ink-on-dark/80">
                        {review.projectType}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
