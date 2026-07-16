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
