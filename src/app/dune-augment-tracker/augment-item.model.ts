export type AugmentCategory = 'armor' | 'melee' | 'ranged' | 'generic';

export interface AugmentItem {
  id: string;
  name: string;
  category: AugmentCategory;
}

export interface AugmentCategoryConfig {
  key: AugmentCategory;
  label: string;
  glyph: string;
}

export const AUGMENT_CATEGORIES: readonly AugmentCategoryConfig[] = [
  { key: 'armor', label: 'Armor', glyph: '⛨' },
  { key: 'melee', label: 'Melee', glyph: '⚔' },
  { key: 'ranged', label: 'Ranged', glyph: '⌖' },
  { key: 'generic', label: 'Generic', glyph: '⚙' },
];

export const AUGMENT_CATEGORY_COLORS: Record<AugmentCategory, string> = {
  armor: '#5f9464',
  melee: '#b1453f',
  ranged: '#c9a227',
  generic: '#4a7bb0',
};

export function augmentCategoryColor(category: AugmentCategory): string {
  return AUGMENT_CATEGORY_COLORS[category];
}
