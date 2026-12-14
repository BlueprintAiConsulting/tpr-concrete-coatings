import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageSquareText,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import {
  ProjectTimelineSchema,
  QuoteRequestSchema,
  SlabConditionSchema,
  SpaceTypeSchema,
  type ProjectTimeline,
  type QuoteRequest,
  type SlabCondition,
  type SpaceType,
} from '../schemas/quote';

interface QuoteDrawerProps {
  isOpen: boolean;
  initialFinishId: string;
  onClose: () => void;
}

type FieldErrors = Partial<Record<'fullName' | 'phone' | 'email' | 'zipCode' | 'notes', string>>;

export function QuoteDrawer({
  isOpen,
  initialFinishId,
  onClose,
}: QuoteDrawerProps): React.JSX.Element | null {
  const finishes = TPR_CATALOG.finishes;
  const defaultFinish = finishes[0];

  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [spaceType, setSpaceType] = useState<SpaceType>('2-Car Garage');
  const [finishId, setFinishId] = useState<string>(
    initialFinishId || defaultFinish?.id || 'obsidian-granite',
  );
  const [slabCondition, setSlabCondition] = useState<SlabCondition>(
    'Road-Salt Pitting or Spalling',
  );
  const [timeline, setTimeline] = useState<ProjectTimeline>('Within 30 Days');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [zipCode, setZipCode] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuoteRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSubmittedQuote(null);
      setErrors({});
      if (initialFinishId) {
        setFinishId(initialFinishId);
      }
    }
  }, [isOpen, initialFinishId]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [step, submittedQuote, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const selectedFinish = finishes.find((item) => item.id === finishId) ?? defaultFinish;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const candidate = {
      spaceType,
      finishId: selectedFinish?.id ?? finishId,
      finishName: selectedFinish?.name ?? 'Obsidian Granite',
      slabCondition,
      timeline,
      fullName,
      phone,
      email,
      zipCode,
      notes,
    };

    const parsed = QuoteRequestSchema.safeParse(candidate);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          key === 'fullName' ||
          key === 'phone' ||
          key === 'email' ||
          key === 'zipCode' ||
          key === 'notes'
        ) {
          if (!nextErrors[key]) {
            nextErrors[key] = issue.message;
          }
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedQuote(parsed.data);
  };

  const firstName = submittedQuote?.fullName.split(' ')[0] ?? 'there';

  return (
    <div
      className="fixed inset-0 z-[var(--z-modal)] flex justify-end bg-canvas-dark/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        className="animate-drawer-in relative z-10 flex h-dvh w-full max-w-xl flex-col overflow-hidden border-l border-border-dark bg-surface-dark text-ink-on-dark shadow-2xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border-dark px-5 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wider text-royal-ink-dark uppercase">
              Free On-Site Inspection
            </p>
            <h2
              id="quote-drawer-title"
              className="font-display text-2xl leading-tight font-bold tracking-tight text-ink-on-dark uppercase"
            >
              {submittedQuote ? 'Quote Request Received' : 'Schedule Your Free Slab Quote'}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-dark bg-canvas-dark text-ink-on-dark transition-colors duration-200 hover:bg-elevated-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submittedQuote ? (
          <div className="flex min-h-0 flex-1 flex-col">
            <div ref={scrollBodyRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              <div className="rounded-xl border border-success/40 bg-canvas-dark p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink-on-dark uppercase">
                      We&apos;ve got your {submittedQuote.spaceType} details, {firstName}.
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted-dark">
                      Mark Tretter will follow up shortly to confirm a quick driveway measurement and
                      bring physical {submittedQuote.finishName} samples directly to ZIP{' '}
                      {submittedQuote.zipCode}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border-dark bg-canvas-dark p-5">
                <p className="text-xs font-bold tracking-wider text-ink-muted-dark uppercase">
                  Project Summary
                </p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-border-dark pb-2">
                    <dt className="text-ink-muted-dark">Space</dt>
                    <dd className="font-semibold text-ink-on-dark">{submittedQuote.spaceType}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border-dark pb-2">
                    <dt className="text-ink-muted-dark">Finish Blend</dt>
                    <dd className="font-semibold text-ink-on-dark">{submittedQuote.finishName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border-dark pb-2">
                    <dt className="text-ink-muted-dark">Slab Condition</dt>
                    <dd className="font-semibold text-ink-on-dark">{submittedQuote.slabCondition}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-muted-dark">Timeline</dt>
                    <dd className="font-semibold text-ink-on-dark">{submittedQuote.timeline}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-royal/60 bg-canvas-dark p-5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-royal-ink-dark uppercase">
                  <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                  <span>Instant SMS Auto-Confirmation Preview</span>
                </div>
                <div className="mt-3 rounded-lg border border-border-dark bg-surface-dark p-4 text-sm leading-relaxed text-ink-on-dark">
                  &ldquo;Hi {firstName}, this is Mark at TPR Concrete Coatings in Hummelstown! Thanks
                  for requesting a free {submittedQuote.spaceType} quote ({submittedQuote.finishName}
                  ). I&apos;m reviewing our Central PA schedule for {submittedQuote.zipCode} and will
                  reach out within the hour. Need us sooner? Call (717) 566-4911.&rdquo;
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 border-t border-border-dark bg-surface-dark px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:px-6">
              <a
                href={TPR_CATALOG.business.phoneHref}
                className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-royal px-4 text-sm font-semibold tabular-nums text-white hover:bg-royal-hover"
              >
                <Phone className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Call {TPR_CATALOG.business.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] flex-1 cursor-pointer rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Back to Site
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div ref={scrollBodyRef} className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              <div className="mb-5 flex items-center gap-2" aria-label="Progress">
                {([1, 2, 3] as const).map((item) => (
                  <div
                    key={item}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                      item <= step ? 'bg-royal' : 'bg-elevated-dark'
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs font-semibold tabular-nums text-ink-muted-dark">
                  Step {step} of 3
                </span>
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <fieldset>
                    <legend className="block font-display text-lg font-bold tracking-wide text-ink-on-dark uppercase">
                      1. Which space are we transforming?
                    </legend>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {SpaceTypeSchema.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSpaceType(option)}
                          aria-pressed={spaceType === option}
                          className={`min-h-[46px] cursor-pointer rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                            spaceType === option
                              ? 'border-royal-ink-dark bg-elevated-dark text-ink-on-dark'
                              : 'border-border-dark bg-canvas-dark text-ink-muted-dark hover:border-ink-muted-dark hover:text-ink-on-dark'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="quote-finish-select"
                      className="block font-display text-lg font-bold tracking-wide text-ink-on-dark uppercase"
                    >
                      2. Preferred finish style
                    </label>
                    <select
                      id="quote-finish-select"
                      value={selectedFinish?.id ?? finishId}
                      onChange={(event) => setFinishId(event.target.value)}
                      className="mt-2.5 min-h-[48px] w-full cursor-pointer rounded-lg border border-border-dark bg-canvas-dark px-4 py-2.5 text-base leading-normal font-medium text-ink-on-dark focus:border-royal-ink-dark focus:outline-none"
                    >
                      {finishes.map((finish) => (
                        <option key={finish.id} value={finish.id}>
                          {finish.name} — {finish.systemCategory}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <fieldset>
                    <legend className="block font-display text-lg font-bold tracking-wide text-ink-on-dark uppercase">
                      Current concrete condition
                    </legend>
                    <div className="mt-3 space-y-2.5">
                      {SlabConditionSchema.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSlabCondition(option)}
                          aria-pressed={slabCondition === option}
                          className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                            slabCondition === option
                              ? 'border-royal-ink-dark bg-elevated-dark text-ink-on-dark'
                              : 'border-border-dark bg-canvas-dark text-ink-muted-dark hover:border-ink-muted-dark hover:text-ink-on-dark'
                          }`}
                        >
                          <span>{option}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="block font-display text-lg font-bold tracking-wide text-ink-on-dark uppercase">
                      Ideal project timeline
                    </legend>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      {ProjectTimelineSchema.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTimeline(option)}
                          aria-pressed={timeline === option}
                          className={`min-h-[46px] cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                            timeline === option
                              ? 'border-royal-ink-dark bg-elevated-dark text-ink-on-dark'
                              : 'border-border-dark bg-canvas-dark text-ink-muted-dark hover:border-ink-muted-dark hover:text-ink-on-dark'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="quote-full-name"
                      className="block text-sm font-semibold text-ink-on-dark"
                    >
                      Full Name *
                    </label>
                    <input
                      id="quote-full-name"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'quote-full-name-error' : undefined}
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Alex Miller"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-border-dark bg-canvas-dark px-4 text-base text-ink-on-dark placeholder:text-ink-muted-dark focus:border-royal-ink-dark focus:outline-none"
                    />
                    {errors.fullName && (
                      <p
                        id="quote-full-name-error"
                        className="mt-1 text-xs font-medium text-danger-ink"
                        role="alert"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-sm font-semibold text-ink-on-dark"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="(717) 555-0192"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-border-dark bg-canvas-dark px-4 text-base text-ink-on-dark placeholder:text-ink-muted-dark focus:border-royal-ink-dark focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="quote-phone-error"
                          className="mt-1 text-xs font-medium text-danger-ink"
                          role="alert"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-zip"
                        className="block text-sm font-semibold text-ink-on-dark"
                      >
                        PA ZIP Code *
                      </label>
                      <input
                        id="quote-zip"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.zipCode)}
                        aria-describedby={errors.zipCode ? 'quote-zip-error' : undefined}
                        value={zipCode}
                        onChange={(event) => setZipCode(event.target.value)}
                        placeholder="17033"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-border-dark bg-canvas-dark px-4 text-base tabular-nums text-ink-on-dark placeholder:text-ink-muted-dark focus:border-royal-ink-dark focus:outline-none"
                      />
                      {errors.zipCode && (
                        <p
                          id="quote-zip-error"
                          className="mt-1 text-xs font-medium text-danger-ink"
                          role="alert"
                        >
                          {errors.zipCode}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-semibold text-ink-on-dark"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'quote-email-error' : undefined}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="alex@example.com"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-border-dark bg-canvas-dark px-4 text-base text-ink-on-dark placeholder:text-ink-muted-dark focus:border-royal-ink-dark focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="quote-email-error"
                        className="mt-1 text-xs font-medium text-danger-ink"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="block text-sm font-semibold text-ink-on-dark"
                    >
                      Project Notes (Optional)
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={errors.notes ? 'quote-notes-error' : undefined}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Approximate dimensions, stem walls, steps, or salt damage..."
                      className="mt-1.5 w-full rounded-lg border border-border-dark bg-canvas-dark p-3.5 text-base text-ink-on-dark placeholder:text-ink-muted-dark focus:border-royal-ink-dark focus:outline-none"
                    />
                    {errors.notes && (
                      <p
                        id="quote-notes-error"
                        className="mt-1 text-xs font-medium text-danger-ink"
                        role="alert"
                      >
                        {errors.notes}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="shrink-0 border-t border-border-dark bg-surface-dark px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
              <div className="mb-3 flex items-center gap-2 text-xs text-ink-muted-dark">
                <ShieldCheck className="h-4 w-4 shrink-0 text-royal-ink-dark" aria-hidden="true" />
                <span>Zero pressure, zero spam. Direct to Mark Tretter in Hummelstown, PA.</span>
              </div>

              <div className="flex items-center gap-3">
                {step > 1 && (
                  <button
                    key="back-step-btn"
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep((prev) => (prev === 3 ? 2 : 1));
                    }}
                    className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border-dark bg-canvas-dark px-4 text-sm font-semibold text-ink-on-dark hover:bg-elevated-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                )}

                {step < 3 ? (
                  <button
                    key="continue-step-btn"
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep((prev) => (prev === 1 ? 2 : 3));
                    }}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-dark"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    key="submit-quote-btn"
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-dark"
                  >
                    <span>Request Free Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
