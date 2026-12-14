import { useEffect, useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { TPR_CATALOG } from '../data/tprContent';

interface MobileStickyBarProps {
  onOpenQuote: (finishId?: string) => void;
}

export function MobileStickyBar({ onOpenQuote }: MobileStickyBarProps): React.JSX.Element {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const updateVisibility = (): void => {
      setVisible(window.scrollY > 280);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-0 left-0 right-0 z-[var(--z-sticky)] border-t border-border-light bg-surface-light px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-200 md:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={TPR_CATALOG.business.phoneHref}
          tabIndex={visible ? 0 : -1}
          className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-royal px-3 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4 text-white" aria-hidden="true" />
          <span>Call Mark</span>
        </a>
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={() => onOpenQuote()}
          className="inline-flex min-h-[48px] flex-[1.4] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-brand px-4 text-sm font-semibold text-white"
        >
          <span>Free On-Site Quote</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
