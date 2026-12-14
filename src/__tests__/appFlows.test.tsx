import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('TPR Concrete Coatings interactive conversion & accessibility flows', () => {
  it('hands off a selected finish from Finish Studio into the 3-step Quote Drawer and submits cleanly', () => {
    render(<App />);

    const slateButton = screen.getAllByRole('button', { name: /Hershey Slate/i })[0]!;
    fireEvent.click(slateButton);

    const quoteFromFinishBtn = screen.getByRole('button', {
      name: /Quote My Floor in Hershey Slate/i,
    });
    fireEvent.click(quoteFromFinishBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog.querySelectorAll('fieldset').length).toBeGreaterThanOrEqual(1);

    const selectEl = within(dialog).getByLabelText(/Preferred finish style/i) as HTMLSelectElement;
    expect(selectEl.value).toBe('hershey-slate');

    fireEvent.click(within(dialog).getByRole('button', { name: /3-Car Garage/i }));
    fireEvent.click(within(dialog).getByRole('button', { name: /Continue/i }));

    expect(dialog.querySelectorAll('fieldset').length).toBeGreaterThanOrEqual(2);
    fireEvent.click(within(dialog).getByRole('button', { name: /As Soon As Possible/i }));
    fireEvent.click(within(dialog).getByRole('button', { name: /Continue/i }));

    expect(within(dialog).queryAllByRole('alert')).toHaveLength(0);

    fireEvent.change(within(dialog).getByLabelText(/Full Name/i), {
      target: { value: 'Taylor Reed' },
    });
    fireEvent.change(within(dialog).getByLabelText(/Phone Number/i), {
      target: { value: '7175550199' },
    });
    fireEvent.change(within(dialog).getByLabelText(/PA ZIP Code/i), {
      target: { value: '17033' },
    });

    fireEvent.click(within(dialog).getByRole('button', { name: /Request Free Quote/i }));

    expect(
      within(dialog).getByText(/We've got your 3-Car Garage details, Taylor\./i),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Instant SMS Auto-Confirmation Preview/i),
    ).toBeInTheDocument();
    expect(within(dialog).getAllByText(/Hershey Slate/i).length).toBeGreaterThanOrEqual(1);
  });

  it('exposes aria-invalid and aria-describedby on Step 3 validation errors and closes on Escape', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Request Free On-Site Quote/i }));
    const dialog = screen.getByRole('dialog');

    fireEvent.click(within(dialog).getByRole('button', { name: /Continue/i }));
    fireEvent.click(within(dialog).getByRole('button', { name: /Continue/i }));
    fireEvent.click(within(dialog).getByRole('button', { name: /Request Free Quote/i }));

    const nameInput = within(dialog).getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAttribute('aria-describedby', 'quote-full-name-error');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('switches Central PA service area details and toggles accessible FAQ regions', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Palmyra' }));
    expect(screen.getByText(/Lebanon County • ZIPs: 17078/i)).toBeInTheDocument();

    const warrantyQuestion = screen.getByRole('button', {
      name: /What does your 15-Year Warranty actually cover/i,
    });
    expect(warrantyQuestion).toHaveAttribute('aria-controls', 'faq-panel-faq-warranty');
    expect(warrantyQuestion).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(warrantyQuestion);
    expect(warrantyQuestion).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById('faq-panel-faq-warranty');
    expect(panel).toHaveAttribute('role', 'region');
  });

  it('initializes hero scroll variable --hero-p cleanly and respects reduced motion', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string): MediaQueryList =>
      ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList);

    render(<App />);
    const heroSection = document.getElementById('top');
    expect(heroSection).not.toBeNull();
    expect(heroSection?.style.getPropertyValue('--hero-p')).toBe('0');

    const videoEl = heroSection?.querySelector('video');
    expect(videoEl).not.toBeNull();
    expect(videoEl?.muted).toBe(true);
    expect(videoEl?.hasAttribute('playsinline')).toBe(true);
    expect(videoEl?.getAttribute('poster')).toContain('hero-garage.webp');
    const sourceEl = videoEl?.querySelector('source');
    expect(sourceEl?.getAttribute('src')).toContain('hero-showroom.mp4');

    const toggleBtn = screen.getByRole('button', { name: /Play background video/i });
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: /Pause background video/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    window.matchMedia = originalMatchMedia;
  });
});
