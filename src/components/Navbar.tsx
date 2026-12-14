import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';
import { resolveImagePath } from '../lib/assets';

interface NavbarProps {
  onOpenQuote: (finishId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Transformations', href: '#transformations' },
  { label: 'Finish Studio', href: '#finishes' },
  { label: '2-Day Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function Navbar({ onOpenQuote }: NavbarProps): React.JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const { business } = TPR_CATALOG;

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[var(--z-nav)] border-b border-border-light bg-surface-light text-ink-on-light">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-h-[44px] cursor-pointer items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          aria-label="TPR Concrete Coatings home"
        >
          <img
            src={resolveImagePath('tpr-logo.png')}
            alt="TPR Concrete Coatings swirl emblem"
            width={48}
            height={40}
            className="h-10 w-auto shrink-0 object-contain"
          />
          <div className="leading-tight">
            <span className="block font-display text-xl font-extrabold tracking-wide text-ink-on-light uppercase">
              TPR Concrete Coatings
            </span>
            <span className="block text-xs font-semibold text-royal-ink-light">
              Hershey &amp; Hummelstown, PA
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap text-sm font-semibold text-ink-muted-light transition-colors duration-200 hover:text-royal-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={business.phoneHref}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-royal px-4 py-2 text-sm font-semibold tabular-nums text-white transition-colors duration-200 hover:bg-royal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-light"
          >
            <Phone className="h-4 w-4 text-white" aria-hidden="true" />
            <span>{business.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-light"
          >
            <span>Free On-Site Quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-light bg-canvas-light text-ink-on-light transition-colors duration-200 hover:bg-elevated-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal xl:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-light bg-surface-light px-4 py-4 xl:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] cursor-pointer items-center rounded-lg px-3 text-base font-semibold text-ink-on-light transition-colors duration-200 hover:bg-canvas-light hover:text-royal-ink-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-border-light pt-4 md:hidden">
            <a
              href={business.phoneHref}
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-royal px-4 text-sm font-semibold tabular-nums text-white"
            >
              <Phone className="h-4 w-4 text-white" aria-hidden="true" />
              <span>Call {business.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white"
            >
              <span>Request Free Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
