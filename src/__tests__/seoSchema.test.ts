import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import { buildTprSeoGraph } from '../lib/seoSchema';

describe('TPR AEO & SEO JSON-LD graph', () => {
  it('contains valid LocalBusiness, AggregateRating, HowTo, and FAQPage entities', () => {
    const graph = buildTprSeoGraph();
    expect(graph['@context']).toBe('https://schema.org');
    expect(graph['@graph'].length).toBeGreaterThanOrEqual(4);

    const business = graph['@graph'].find(
      (node) => node['@type'] === 'HomeAndConstructionBusiness',
    );
    expect(business).toBeDefined();
    expect(business?.['name']).toBe('TPR Concrete Coatings');

    const sameAs = business?.['sameAs'] as string[] | undefined;
    expect(Array.isArray(sameAs)).toBe(true);
    for (const url of sameAs ?? []) {
      expect(url.startsWith('https://')).toBe(true);
    }

    const rating = business?.['aggregateRating'] as Record<string, string> | undefined;
    expect(rating?.['ratingValue']).toBe('5.0');
    expect(rating?.['reviewCount']).toBe('37');

    const areaServed = business?.['areaServed'] as Array<Record<string, string>> | undefined;
    const areaNames = (areaServed ?? []).map((item) => item['name']);
    expect(areaNames).toContain('Hershey, PA');
    expect(areaNames).toContain('Hummelstown, PA');

    const faqPage = graph['@graph'].find((node) => node['@type'] === 'FAQPage');
    const faqEntries = faqPage?.['mainEntity'] as unknown[] | undefined;
    expect(faqEntries).toHaveLength(6);
  });

  it('declares iMessage and Open Graph 1200x630 JPEG preview and Apple touch icon in index.html', () => {
    expect(indexHtml).toContain(
      'property="og:image" content="https://hiretprcc.com/images/og-preview.jpg"',
    );
    expect(indexHtml).toContain('property="og:image:type" content="image/jpeg"');
    expect(indexHtml).toContain('property="og:image:width" content="1200"');
    expect(indexHtml).toContain('property="og:image:height" content="630"');
    expect(indexHtml).toContain(
      'rel="apple-touch-icon" sizes="180x180" href="./images/apple-touch-icon.png"',
    );
    expect(indexHtml).toContain('name="theme-color" content="#0B1324"');
  });
});
