import { CATEGORIES, TIER_COLORS, tierColor } from './unique-item.model';

describe('unique item model', () => {
  it('defines each supported unique category once', () => {
    expect(CATEGORIES.map(({ key }) => key)).toEqual(['weapon', 'garment', 'utility', 'vehicle']);
    expect(new Set(CATEGORIES.map(({ key }) => key)).size).toBe(CATEGORIES.length);
  });

  it('returns the configured tier color or the fallback for an unknown tier', () => {
    expect(tierColor(3)).toBe(TIER_COLORS[3]);
    expect(tierColor(0)).toBe('#8a7a63');
  });
});
