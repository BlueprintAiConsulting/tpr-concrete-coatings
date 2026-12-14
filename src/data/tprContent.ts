import { TprCatalogSchema, type TprCatalog } from '../schemas/catalog';

const RAW_CATALOG: TprCatalog = {
  business: {
    brandName: 'TPR Concrete Coatings',
    ownerName: 'Mark Tretter',
    teamHighlight: 'Veteran-owned & locally operated by Mark Tretter and Gage — zero subcontractors.',
    phoneDisplay: '(717) 566-4911',
    phoneHref: 'tel:+17175664911',
    email: 'mark@hireTPRcc.com',
    streetAddress: '1152 Mae Street - Pmb 245',
    city: 'Hummelstown',
    state: 'PA',
    postalCode: '17036',
    latitude: 40.2653681,
    longitude: -76.7083033,
    googleRating: '5.0',
    googleReviewCount: 37,
    warrantyYears: 15,
    turnaroundLabel: '2-Day Deep-Bond Install',
  },
  finishes: [
    {
      id: 'obsidian-granite',
      name: 'Obsidian Granite',
      systemCategory: 'Epoxy Flake Systems',
      tagline: 'High-contrast charcoal base with metallic silver-white flake',
      description:
        'Our signature Hershey showroom finish. Deep obsidian and cool granite flakes camouflage tire dust while catching overhead LED light with a glass-smooth, non-slip polyaspartic sheen.',
      imageFile: 'swatch-obsidian.webp',
      accentHex: '#D62828',
      uvStability: '100% UV-Stable Polyaspartic Topcoat',
      slipResistance: 'Textured Chip Profile (Wet/Snow Rated)',
      turnaround: '2 Days (Walkable in 12h, Parkable in 24h)',
      bestFor: ['2-Car & 3-Car Garages', 'Collector Car Bays', 'Home Workshops'],
    },
    {
      id: 'hershey-slate',
      name: 'Hershey Slate',
      systemCategory: 'Epoxy Flake Systems',
      tagline: 'Balanced pewter, cool slate gray & crisp white quartz blend',
      description:
        'Clean architectural gray engineered to brighten Central PA garages and walkout basements. Effortlessly hides winter road-salt residue and resists hot-tire pickup year-round.',
      imageFile: 'swatch-hershey-slate.webp',
      accentHex: '#64748B',
      uvStability: '100% UV-Stable Polyaspartic Topcoat',
      slipResistance: 'Medium Broadcast Grip Texture',
      turnaround: '2 Days (Walkable in 12h, Parkable in 24h)',
      bestFor: ['Everyday Family Garages', 'Finished Basements', 'Laundry & Mudrooms'],
    },
    {
      id: 'saddle-tan',
      name: 'Saddle Tan Stone',
      systemCategory: 'Epoxy Flake Systems',
      tagline: 'Warm sandstone, espresso & cream natural aggregate tones',
      description:
        'Designed to complement PA fieldstone, brick, and warm cedar exteriors. Popular for covered backyard patios, pool decks, and Tuscan-toned garage interiors.',
      imageFile: 'swatch-saddle-tan.webp',
      accentHex: '#B45309',
      uvStability: 'Zero-Yellowing Exterior UV Polyaspartic',
      slipResistance: 'Enhanced Wet-Barefoot & Patio Grip',
      turnaround: '2 Days (Weather-Sealed Finish)',
      bestFor: ['Covered Patios & Porches', 'Pool Surrounds', 'Warm-Toned Garages'],
    },
    {
      id: 'tidal-charcoal',
      name: 'Tidal Charcoal',
      systemCategory: 'Epoxy Flake Systems',
      tagline: 'Cool steel blue-gray, deep charcoal & crisp arctic flake',
      description:
        'A crisp, modern blue-slate profile that pairs cleanly with black garage cabinetry, stainless tool chests, and contemporary home exteriors across Dauphin County.',
      imageFile: 'swatch-tidal-charcoal.webp',
      accentHex: '#0284C7',
      uvStability: '100% UV-Stable Polyaspartic Topcoat',
      slipResistance: 'Full-Broadcast Micro-Texture',
      turnaround: '2 Days (Walkable in 12h, Parkable in 24h)',
      bestFor: ['Modern 3-Car Garages', 'Home Gyms', 'Showroom Bays'],
    },
    {
      id: 'solid-graphite',
      name: 'Solid Industrial Graphite',
      systemCategory: 'Epoxy Solid Color System',
      tagline: 'Monolithic high-build dark graphite satin-gloss system',
      description:
        'Seamless, ultra-dense 100% solids pigmented epoxy locked under a chemical-resistant polyaspartic topcoat. Built for commercial kitchens, bays, and clean-room workshops.',
      imageFile: 'swatch-solid-graphite.webp',
      accentHex: '#334155',
      uvStability: 'High-Wear Chemical & UV Topcoat',
      slipResistance: 'Optional Micro-Silica Anti-Slip Additive',
      turnaround: '2–3 Days (Heavy-Load Rated)',
      bestFor: ['Commercial Kitchens & Restaurants', 'Warehouses', 'Auto & Equipment Bays'],
    },
    {
      id: 'polyaspartic-grind-seal',
      name: 'Polyaspartic Grind & Seal',
      systemCategory: 'Polyaspartic Grind & Seal',
      tagline: 'Diamond-ground natural concrete aggregate with crystal clear seal',
      description:
        'Highlights the natural character of your existing concrete slab through mechanical diamond grinding and a penetrating, crystal-clear satin polyaspartic seal.',
      imageFile: 'swatch-grind-seal.webp',
      accentHex: '#78716C',
      uvStability: 'Clear Non-Yellowing Aliphatic Seal',
      slipResistance: 'Natural Ground Concrete Profile',
      turnaround: '1–2 Days (Rapid Return to Service)',
      bestFor: ['Retail & Restaurant Dining', 'Walkout Basements', 'Architectural Patios'],
    },
  ],
  processSteps: [
    {
      stepNumber: '01',
      dayLabel: 'DAY 1 • MORNING',
      title: 'Mechanical Diamond Grinding & HEPA Extraction',
      summary:
        'We never cut corners with acid washing. Industrial planetary diamond grinders open the concrete pores to a uniform CSP-2/3 profile while HEPA vacuums capture dust cleanly.',
      specBadge: 'CSP-2/3 Profile • Zero Acid Etch',
    },
    {
      stepNumber: '02',
      dayLabel: 'DAY 1 • MIDDAY',
      title: 'Road-Salt Spall Repair & Moisture Vapor Prep',
      summary:
        'Pitted concrete, control joints, and freeze-thaw cracks are chased and rebuilt flush with rapid-cure polyurea mender, stopping sub-slab moisture from lifting your floor.',
      specBadge: 'Crack & Salt-Pit Reconstruction',
    },
    {
      stepNumber: '03',
      dayLabel: 'DAY 1 • AFTERNOON',
      title: '100% Solids Deep-Bond Base & Full Flake Broadcast',
      summary:
        'Unlike rushed 1-day polyurea-only coats that sit thin on the surface, our high-build 100% solids epoxy base penetrates deep into concrete pores and anchors a full-rejection flake layer.',
      specBadge: 'Deep Concrete Penetration',
    },
    {
      stepNumber: '04',
      dayLabel: 'DAY 2 • FINISH',
      title: 'Scrape, Vacuum & UV-Stable Polyaspartic Topcoat',
      summary:
        'After curing overnight for maximum adhesion, we knock down sharp edges and lock the floor in a thick, UV-stable aliphatic polyaspartic topcoat immune to hot tires, oil, and PA road salt.',
      specBadge: '15-Year Adhesion Warranty',
    },
  ],
  applications: [
    {
      id: 'residential-garages',
      title: 'Residential Garages & Workshops',
      category: 'Residential',
      systemUsed: 'Epoxy Flake Systems + UV Polyaspartic Topcoat',
      description:
        'Engineered to defeat Central Pennsylvania winter brine, hot-tire pickup, and dropped tools. Transform stained, crumbling slabs into clean showroom floors.',
      highlights: [
        'Hot-tire & road-salt resistant',
        'Seamless stem-wall coverage available',
        'Wipes clean with a squeegee or hose',
      ],
      imageFile: 'application-garage.webp',
    },
    {
      id: 'patios-basements',
      title: 'Patios, Pool Decks & Basements',
      category: 'Residential',
      systemUsed: 'UV-Stable Polyaspartic & Grind & Seal Systems',
      description:
        'Zero-yellowing outdoor formulas handle direct summer sun and freezing PA winters, while moisture-mitigating basement systems turn damp concrete into livable space.',
      highlights: [
        'Slip-resistant wet texture profiles',
        '100% UV stable — never ambers in sun',
        'Breathable moisture-vapor engineered prep',
      ],
      imageFile: 'application-patio.webp',
    },
    {
      id: 'commercial-restaurants',
      title: 'Commercial, Showrooms & Restaurants',
      category: 'Commercial',
      systemUsed: 'Solid Color Epoxy & Heavy-Duty Polyaspartic',
      description:
        'High-build, chemical-resistant flooring for Hershey & Harrisburg showrooms, restaurant kitchens, service bays, and warehouses with minimal downtime.',
      highlights: [
        'Resists fuels, sanitizers & heavy traffic',
        'Rapid 2-day off-hours scheduling',
        'Clean, high-reflectance finish lowers lighting load',
      ],
      imageFile: 'application-commercial.webp',
    },
  ],
  reviews: [
    {
      id: 'review-1',
      reviewer: 'David K.',
      location: 'Hershey, PA',
      projectType: '3-Car Garage • Obsidian Granite',
      dateLabel: 'Verified Google Review • Nov 2026',
      rating: 5,
      quote:
        'Mark and Gage completely saved our salt-pitted garage floor. They explained why a 2-day epoxy base plus polyaspartic topcoat bonds better than 1-day franchises, ground every inch cleanly, and left zero mess.',
    },
    {
      id: 'review-2',
      reviewer: 'Sarah & Tom M.',
      location: 'Hummelstown, PA',
      projectType: '2-Car Garage & Steps • Hershey Slate',
      dateLabel: 'Verified Google Review • Oct 2026',
      rating: 5,
      quote:
        'Veteran-owned attention to detail shows in everything they do. Communication from Mark was spot-on, pricing was straightforward, and our garage now looks like the cleanest room in the house.',
    },
    {
      id: 'review-3',
      reviewer: 'Brian R.',
      location: 'Harrisburg, PA',
      projectType: 'Covered Patio & Basement • Saddle Tan',
      dateLabel: 'Verified Google Review • Sep 2026',
      rating: 5,
      quote:
        'Had both our patio and basement coated by TPR. They repaired old hairline cracks I thought were permanent and matched the slip resistance perfectly for wet shoes. Easily worth every penny.',
    },
  ],
  serviceAreas: [
    {
      id: 'hershey',
      city: 'Hershey, PA',
      county: 'Dauphin County',
      driveTime: '8 mins from Hummelstown HQ',
      zipCodes: ['17033'],
      localFocus:
        'Luxury 2-car & 3-car residential garages, stone patios, and showrooms around Derry Township and Hershey Country Club neighborhoods.',
      popularProjects: ['Full-Broadcast Garage Flake', 'Covered Patio Coatings', 'Walkout Basements'],
    },
    {
      id: 'hummelstown',
      city: 'Hummelstown, PA',
      county: 'Dauphin County',
      driveTime: 'Local Home Base',
      zipCodes: ['17036'],
      localFocus:
        'Rapid on-site evaluations right from our Mae Street base in Hummelstown for residential slabs, older historic concrete repairs, and local businesses.',
      popularProjects: ['Salt-Pitted Slab Restoration', 'Residential Garages', 'Commercial Bays'],
    },
    {
      id: 'harrisburg',
      city: 'Harrisburg, PA',
      county: 'Dauphin County',
      driveTime: '15 mins from HQ',
      zipCodes: ['17101', '17109', '17110', '17111', '17112'],
      localFocus:
        'Residential garage transformations across Lower Paxton and Susquehanna Township plus restaurant kitchens and commercial floors across the Harrisburg metro.',
      popularProjects: ['Commercial Kitchens & Showrooms', '2-Car Garage Systems', 'Basement Sealing'],
    },
    {
      id: 'palmyra',
      city: 'Palmyra, PA',
      county: 'Lebanon County',
      driveTime: '14 mins from HQ',
      zipCodes: ['17078'],
      localFocus:
        'Heavy-duty garage, pole-barn, and covered patio installations engineered to shrug off Route 422 & winter brine tracked onto home concrete.',
      popularProjects: ['Pole Barn & Workshop Floors', '3-Car Garages', 'Porch & Patio Flake'],
    },
    {
      id: 'mechanicsburg',
      city: 'Mechanicsburg, PA',
      county: 'Cumberland County',
      driveTime: '22 mins from HQ',
      zipCodes: ['17050', '17055'],
      localFocus:
        'West Shore homeowners upgrading builder-grade slabs in Silver Spring and Hampden Townships with UV-stable decorative flake finishes.',
      popularProjects: ['New-Build Garage Upgrades', 'Basement Rec Rooms', 'Patio Resurfacing'],
    },
    {
      id: 'camp-hill',
      city: 'Camp Hill, PA',
      county: 'Cumberland County',
      driveTime: '20 mins from HQ',
      zipCodes: ['17011'],
      localFocus:
        'Precision mechanical prep and moisture-vapor mitigation for established Camp Hill garages and lower-level living areas.',
      popularProjects: ['Older Slab Crack Repair', 'Hershey Slate Garages', 'Grind & Seal Basements'],
    },
    {
      id: 'lebanon',
      city: 'Lebanon, PA',
      county: 'Lebanon County',
      driveTime: '25 mins from HQ',
      zipCodes: ['17042', '17046'],
      localFocus:
        'Commercial warehouses, equipment bays, and residential garage transformations throughout Lebanon Valley backed by our 15-year warranty.',
      popularProjects: ['Solid Color Industrial Epoxy', 'Residential Garages', 'Retail Grind & Seal'],
    },
  ],
  faqs: [
    {
      id: 'faq-1-vs-2-day',
      question: 'Why does TPR install over 2 days instead of rushing a "1-day" floor?',
      answer:
        'Rushed 1-day franchises apply thin polyurea straight to concrete, which cures too fast to soak deep into the slab pores. TPR uses a 2-day hybrid system: Day 1 pairs mechanical diamond grinding and moisture-barrier crack repair with a thick 100% solids epoxy base that wicks deep into concrete before a full flake broadcast. Day 2 locks it in with a UV-stable polyaspartic topcoat—producing dramatically stronger adhesion against PA freeze-thaw cycles.',
    },
    {
      id: 'faq-pa-salt',
      question: 'Will road salt, snowmelt, or hot tires peel or stain a TPR coating?',
      answer:
        'No. Central Pennsylvania winter brine destroys bare concrete through spalling, while cheap big-box epoxy kits lift under hot car tires. Our non-porous polyaspartic topcoat is chemically resistant to road salt, motor oil, and brake fluid, and prevents hot-tire pickup year-round. A quick hose-down or squeegee restores the finish.',
    },
    {
      id: 'faq-prep',
      question: 'How do you prepare cracked, pitted, or previously painted concrete?',
      answer:
        'Every job begins with heavy planetary diamond grinding (never acid etching) connected to HEPA dust extractors to create a clean CSP-2/3 mechanical profile and strip old peeling paint. We then chase cracks and salt pits and rebuild them flush with rapid-cure polyurea concrete mender before laying a drop of coating.',
    },
    {
      id: 'faq-warranty',
      question: 'What does your 15-Year Warranty actually cover?',
      answer:
        'Every residential installation by TPR Concrete Coatings is backed by our straightforward 15-Year Warranty against peeling, delamination, blistering, and hot-tire pickup caused by installation or material failure. No fine-print traps—Mark Tretter stands behind every slab locally from Hummelstown.',
    },
    {
      id: 'faq-return-to-service',
      question: 'How soon can we walk on and park vehicles on our new floor?',
      answer:
        'You can walk on the finished floor roughly 12 hours after our Day 2 polyaspartic topcoat is applied, move lightweight storage cabinets back in at 24 hours, and park full-size cars, SUVs, and trucks back inside within 24–36 hours depending on seasonal ambient temperature.',
    },
    {
      id: 'faq-service-area',
      question: 'Which Central PA towns do you serve and what does an on-site quote include?',
      answer:
        'Based in Hummelstown (17036), TPR Concrete Coatings serves Hershey, Harrisburg, Palmyra, Mechanicsburg, Camp Hill, Lebanon, and surrounding Dauphin, Lebanon, and Cumberland County communities. Mark personally inspects slab moisture, measures square footage, brings physical flake samples to your driveway, and provides a clear written quote with zero pressure.',
    },
  ],
};

export const TPR_CATALOG: TprCatalog = TprCatalogSchema.parse(RAW_CATALOG);
