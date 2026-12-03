import { UNIQUE_ITEMS } from './unique-items.data';

describe('UNIQUE_ITEMS', () => {
  it('contains named items with valid categories and tiers', () => {
    expect(UNIQUE_ITEMS.length).toBeGreaterThan(0);
    expect(UNIQUE_ITEMS.every((item) =>
      item.name.length > 0 &&
      ['weapon', 'garment', 'utility', 'vehicle'].includes(item.category) &&
      item.tier >= 1 &&
      item.tier <= 6
    )).toBe(true);
  });

  it('generates persistence ids by slugifying item names', () => {
    expect(UNIQUE_ITEMS.every(({ id, name }) =>
      id === name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    )).toBe(true);

    const wayfinderHelms = UNIQUE_ITEMS.filter(({ name }) => name === 'Wayfinder Helm');
    expect(wayfinderHelms).toHaveLength(1);
    expect(wayfinderHelms.map(({ id }) => id)).toEqual(['wayfinder-helm']);
  });
});
