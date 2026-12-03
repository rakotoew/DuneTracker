import { AUGMENT_ITEMS } from './augment-item.data';

describe('AUGMENT_ITEMS', () => {
  it('contains named items with valid categories', () => {
    expect(AUGMENT_ITEMS.length).toBeGreaterThan(0);
    expect(AUGMENT_ITEMS.every((item) =>
      item.name.length > 0 &&
      ['armor', 'melee', 'ranged', 'tool', 'vehicle', 'generic'].includes(item.category)
    )).toBe(true);
  });

  it('assigns a non-empty, unique persistence id to every item', () => {
    const ids = AUGMENT_ITEMS.map(({ id }) => id);

    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
