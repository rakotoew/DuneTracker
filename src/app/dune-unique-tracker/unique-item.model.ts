export type UniqueCategory = 'weapon' | 'garment' | 'utility' | 'vehicle';

export interface UniqueItem {
  id: string;
  name: string;
  category: UniqueCategory;
  tier: number;
}

export interface CategoryConfig {
  key: UniqueCategory;
  label: string;
  glyph: string;
}

export const CATEGORIES: readonly CategoryConfig[] = [
  { key: 'weapon', label: 'Weapons', glyph: '⚔' },
  { key: 'garment', label: 'Garments', glyph: '⛨' },
  { key: 'utility', label: 'Utility', glyph: '⚙' },
  { key: 'vehicle', label: 'Vehicles', glyph: '⛯' },
];

export const TIER_COLORS: Record<number, string> = {
  1: '#8a7a63',
  2: '#8f8452',
  3: '#8f9a4f',
  4: '#c98a3f',
  5: '#c1552c',
  6: '#a3312f',
};

export function tierColor(tier: number): string {
  return TIER_COLORS[tier] ?? '#8a7a63';
}
