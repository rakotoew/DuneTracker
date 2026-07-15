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
  1: '#e6d6f5',
  2: '#cfb0ec',
  3: '#b184e0',
  4: '#9058d2',
  5: '#6f36ad',
  6: '#4a1d80',
};

export function tierColor(tier: number): string {
  return TIER_COLORS[tier] ?? '#8a7a63';
}
