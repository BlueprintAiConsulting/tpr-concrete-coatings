import { useState } from 'react';
import { ApplicationsSection } from './components/ApplicationsSection';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { FinishStudio } from './components/FinishStudio';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { QuoteDrawer } from './components/QuoteDrawer';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreaFaqSection } from './components/ServiceAreaFaqSection';

export function App(): React.JSX.Element {
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);
  const [selectedFinishId, setSelectedFinishId] = useState<string>('obsidian-granite');

  const handleOpenQuote = (finishId?: string): void => {
    if (finishId) {
      setSelectedFinishId(finishId);
    }
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-canvas-dark text-ink-on-dark">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[var(--z-modal)] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar onOpenQuote={handleOpenQuote} />
      <main id="main-content">
        <HeroSection onOpenQuote={handleOpenQuote} />
        <BeforeAfterShowcase />
        <FinishStudio onQuoteWithFinish={handleOpenQuote} />
        <ProcessSection />
        <ApplicationsSection onOpenQuote={handleOpenQuote} />
        <ReviewsSection />
        <ServiceAreaFaqSection onOpenQuote={handleOpenQuote} />
      </main>
      <Footer onOpenQuote={handleOpenQuote} />
      <MobileStickyBar onOpenQuote={handleOpenQuote} />
      <QuoteDrawer
        isOpen={quoteOpen}
        initialFinishId={selectedFinishId}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}

export default App;
