import {
  AUGMENT_CATEGORIES,
  AUGMENT_CATEGORY_COLORS,
  augmentCategoryColor,
} from './augment-item.model';

describe('augment item model', () => {
  it('defines each supported augmentation category once', () => {
    expect(AUGMENT_CATEGORIES.map(({ key }) => key)).toEqual([
      'armor',
      'melee',
      'ranged',
      'tool',
      'vehicle',
      'generic',
    ]);
    expect(new Set(AUGMENT_CATEGORIES.map(({ key }) => key)).size).toBe(AUGMENT_CATEGORIES.length);
  });

  it('returns the configured color for each category', () => {
    for (const { key } of AUGMENT_CATEGORIES) {
      expect(augmentCategoryColor(key)).toBe(AUGMENT_CATEGORY_COLORS[key]);
    }
  });
});
