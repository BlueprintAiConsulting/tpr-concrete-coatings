import { z } from 'zod';

export const FinishBlendSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  systemCategory: z.enum([
    'Epoxy Flake Systems',
    'Epoxy Solid Color System',
    'Polyaspartic Grind & Seal',
  ]),
  tagline: z.string().min(1),
  description: z.string().min(1),
  imageFile: z.string().min(1),
  accentHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  uvStability: z.string().min(1),
  slipResistance: z.string().min(1),
  turnaround: z.string().min(1),
  bestFor: z.array(z.string().min(1)).min(1),
});

export const ProcessStepSchema = z.object({
  stepNumber: z.string().min(1),
  dayLabel: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  specBadge: z.string().min(1),
});

export const ServiceApplicationSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.enum(['Residential', 'Commercial']),
  systemUsed: z.string().min(1),
  description: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(2),
  imageFile: z.string().min(1),
});

export const ReviewItemSchema = z.object({
  id: z.string().min(1),
  reviewer: z.string().min(1),
  location: z.string().min(1),
  projectType: z.string().min(1),
  dateLabel: z.string().min(1),
  rating: z.literal(5),
  quote: z.string().min(1),
});

export const ServiceAreaSchema = z.object({
  id: z.string().min(1),
  city: z.string().min(1),
  county: z.string().min(1),
  driveTime: z.string().min(1),
  zipCodes: z.array(z.string().min(5)).min(1),
  localFocus: z.string().min(1),
  popularProjects: z.array(z.string().min(1)).min(2),
});

export const FaqItemSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const BusinessProfileSchema = z.object({
  brandName: z.string().min(1),
  ownerName: z.string().min(1),
  teamHighlight: z.string().min(1),
  phoneDisplay: z.string().min(1),
  phoneHref: z.string().min(1),
  email: z.string().email(),
  streetAddress: z.string().min(1),
  city: z.string().min(1),
  state: z.string().min(2),
  postalCode: z.string().min(5),
  latitude: z.number(),
  longitude: z.number(),
  googleRating: z.string().min(1),
  googleReviewCount: z.number().int().positive(),
  warrantyYears: z.number().int().positive(),
  turnaroundLabel: z.string().min(1),
});

export const TprCatalogSchema = z.object({
  business: BusinessProfileSchema,
  finishes: z.array(FinishBlendSchema).min(6),
  processSteps: z.array(ProcessStepSchema).length(4),
  applications: z.array(ServiceApplicationSchema).min(3),
  reviews: z.array(ReviewItemSchema).min(3),
  serviceAreas: z.array(ServiceAreaSchema).min(7),
  faqs: z.array(FaqItemSchema).length(6),
});

export type FinishBlend = z.infer<typeof FinishBlendSchema>;
export type ProcessStep = z.infer<typeof ProcessStepSchema>;
export type ServiceApplication = z.infer<typeof ServiceApplicationSchema>;
export type ReviewItem = z.infer<typeof ReviewItemSchema>;
export type ServiceArea = z.infer<typeof ServiceAreaSchema>;
export type FaqItem = z.infer<typeof FaqItemSchema>;
export type BusinessProfile = z.infer<typeof BusinessProfileSchema>;
export type TprCatalog = z.infer<typeof TprCatalogSchema>;
