import { z } from 'zod';

export const SpaceTypeSchema = z.enum([
  '2-Car Garage',
  '3-Car Garage',
  'Basement',
  'Patio / Pool Deck',
  'Commercial / Showroom',
]);

export const SlabConditionSchema = z.enum([
  'Good / Minimal Hairline Cracks',
  'Road-Salt Pitting or Spalling',
  'Previous Paint or Failing Coating',
  'New Pour / Uncoated Slab',
]);

export const ProjectTimelineSchema = z.enum([
  'As Soon As Possible',
  'Within 30 Days',
  '1–3 Months',
  'Just Planning',
]);

export const QuoteRequestSchema = z.object({
  spaceType: SpaceTypeSchema,
  finishId: z.string().min(1, 'Please select a coating finish'),
  finishName: z.string().min(1, 'Please select a coating finish'),
  slabCondition: SlabConditionSchema,
  timeline: ProjectTimelineSchema,
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
      },
      'Please enter a valid 10-digit US phone number',
    ),
  email: z
    .string()
    .trim()
    .refine((val) => val === '' || z.string().email().safeParse(val).success, 'Please enter a valid email address'),
  zipCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, 'Please enter a valid 5-digit Pennsylvania ZIP code'),
  notes: z.string().trim().max(500, 'Notes must be 500 characters or fewer'),
});

export type SpaceType = z.infer<typeof SpaceTypeSchema>;
export type SlabCondition = z.infer<typeof SlabConditionSchema>;
export type ProjectTimeline = z.infer<typeof ProjectTimelineSchema>;
export type QuoteRequest = z.infer<typeof QuoteRequestSchema>;
