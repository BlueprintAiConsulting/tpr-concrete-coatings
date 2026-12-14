import { TPR_CATALOG } from '../data/tprContent';

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': ReadonlyArray<Record<string, unknown>>;
}

export function buildTprSeoGraph(): JsonLdGraph {
  const { business, finishes, processSteps, serviceAreas, faqs } = TPR_CATALOG;
  const baseUrl = 'https://hiretprcc.com';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HomeAndConstructionBusiness',
        '@id': `${baseUrl}/#business`,
        name: business.brandName,
        url: `${baseUrl}/`,
        image: `${baseUrl}/images/hero-garage.webp`,
        telephone: '+1-717-566-4911',
        email: business.email,
        priceRange: '$$',
        founder: {
          '@type': 'Person',
          name: business.ownerName,
        },
        description:
          'Veteran-owned, locally operated concrete floor coating contractor serving Hershey, Hummelstown, Harrisburg, and Central PA with 2-day deep-bond epoxy and polyaspartic systems backed by a 15-year warranty.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: business.streetAddress,
          addressLocality: business.city,
          addressRegion: business.state,
          postalCode: business.postalCode,
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: business.latitude,
          longitude: business.longitude,
        },
        areaServed: [
          ...serviceAreas.map((area) => ({
            '@type': 'City',
            name: area.city,
          })),
          { '@type': 'AdministrativeArea', name: 'Dauphin County, PA' },
          { '@type': 'AdministrativeArea', name: 'Lebanon County, PA' },
          { '@type': 'AdministrativeArea', name: 'Cumberland County, PA' },
        ],
        sameAs: [
          'https://www.google.com/maps/search/?api=1&query=TPR+Concrete+Coatings+Hummelstown+PA',
          'https://g.co/kgs/uGZgJwG',
        ],
        knowsAbout: [
          'Polyaspartic concrete floor coatings',
          '100% solids epoxy flake floor systems',
          'Mechanical diamond concrete grinding',
          'Road-salt spall repair and moisture vapor barriers',
          'Residential garage floor coatings Hershey PA',
          'Commercial and restaurant concrete coatings Central PA',
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: business.googleRating,
          reviewCount: String(business.googleReviewCount),
          bestRating: '5',
          worstRating: '1',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Concrete Floor Coating Systems',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Epoxy Flake Systems',
                description:
                  '2-day mechanical diamond ground 100% solids epoxy base with full decorative vinyl flake broadcast and UV-stable polyaspartic topcoat.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Epoxy Solid Color System',
                description:
                  'Heavy-duty monolithic high-build pigmented epoxy floor system engineered for commercial spaces, showrooms, restaurants, and garages.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Polyaspartic Grind & Seal Systems',
                description:
                  'Diamond-ground exposed concrete sealed with a crystal-clear, non-yellowing aliphatic polyaspartic topcoat.',
              },
            },
          ],
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${baseUrl}/#process`,
        name: 'TPR 2-Day Deep-Bond Concrete Floor Coating Installation Process',
        description:
          'Four-stage mechanical diamond grinding, concrete repair, deep-bond epoxy base, and UV-stable polyaspartic topcoat process.',
        totalTime: 'P2D',
        step: processSteps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.summary,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/#finishes`,
        name: 'TPR Signature Concrete Coating Finishes',
        numberOfItems: finishes.length,
        itemListElement: finishes.map((finish, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: finish.name,
          description: finish.tagline,
        })),
      },
    ],
  };
}
