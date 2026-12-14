import { describe, expect, it } from 'vitest';
import { QuoteRequestSchema } from '../schemas/quote';

describe('QuoteRequestSchema', () => {
  const validPayload = {
    spaceType: '2-Car Garage' as const,
    finishId: 'obsidian-granite',
    finishName: 'Obsidian Granite',
    slabCondition: 'Road-Salt Pitting or Spalling' as const,
    timeline: 'Within 30 Days' as const,
    fullName: 'Jordan Miller',
    phone: '(717) 555-0148',
    email: 'jordan@example.com',
    zipCode: '17033',
    notes: 'Slight salt pitting near garage door',
  };

  it('accepts a valid Central PA residential quote request', () => {
    const result = QuoteRequestSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it('allows optional empty email', () => {
    const result = QuoteRequestSchema.safeParse({
      ...validPayload,
      email: '',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid phone numbers and non-5-digit ZIP codes', () => {
    const result = QuoteRequestSchema.safeParse({
      ...validPayload,
      phone: '12345',
      zipCode: '1703',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path[0]);
      expect(paths).toContain('phone');
      expect(paths).toContain('zipCode');
    }
  });
});
