import { AugmentCategory, AugmentItem } from './augment-item.model';

const RAW_ITEMS: ReadonlyArray<[string, AugmentCategory]> = [
  // Armor (Garment) augmentations
  ['Blade-warding Weave Augmentations', 'armor'],
  ['Concussive Dampening Augmentations', 'armor'],
  ['Concussive Redirection Augmentations', 'armor'],
  ['Curative-infused Padding Augmentations', 'armor'],
  ['Dart-proof Latticing Augmentations', 'armor'],
  ['Desert-tested Weave Augmentations', 'armor'],
  ['Detoxifying Fabrics Augmentations', 'armor'],
  ['Energy Dispersing Padding Augmentations', 'armor'],
  ['Energy Resistant Weave Augmentations', 'armor'],
  ['Flame-resistant Fabrics Augmentations', 'armor'],
  ['Garment Reinforcement Augmentations', 'armor'],
  ['Penetrative Reinforcement Augmentations', 'armor'],
  ['Radiation Absorbing Fabrics Augmentations', 'armor'],
  ['Radiation Shielded Latticing Augmentations', 'armor'],
  ['Woven Reinforcement Augmentations', 'armor'],

  // Melee augmentations
  ['Aggressive Grip Adjuster Augmentations', 'melee'],
  ['Blade Blood Grooves Augmentations', 'melee'],
  ['Blade Flexi-Coating Augmentations', 'melee'],
  ['Blade Grip Adjuster Augmentations', 'melee'],
  ['Blade Optimizer Augmentations', 'melee'],
  ['Blade Sharpener Augmentations', 'melee'],
  ['Defensive Grip Adjuster Augmentations', 'melee'],
  ['Edge Optimizer Augmentations', 'melee'],
  ['Heavy Blade Adjuster Augmentations', 'melee'],
  ['Heavy Metal Blade Coating Augmentations', 'melee'],
  ['Lightweight Adjuster Augmentations', 'melee'],

  // Ranged augmentations (likely incomplete past "J" — see note above)
  ['Barrel Extender Augmentations', 'ranged'],
  ['Capacity Expander Augmentations', 'ranged'],
  ['Disruptive Coating Augmentations', 'ranged'],
  ['Disruptor M11 Amplifier Augmentations', 'ranged'],
  ['Disruptor M11 Heavy Kit Augmentations', 'ranged'],
  ['Disruptor M11 Personnel-Buster Augmentations', 'ranged'],
  ['Disruptor M11 Precision Tuning Augmentations', 'ranged'],
  ['Disruptor M11 Quickloader Augmentations', 'ranged'],
  ['Disruptor M11 Shield Breaker Augmentations', 'ranged'],
  ['Disruptor M11 Sprayer Augmentations', 'ranged'],
  ['Drillshot FK7 Amplifier Augmentations', 'ranged'],
  ['Drillshot FK7 Optimizer Augmentations', 'ranged'],
  ['Drillshot FK7 Quickloader Augmentations', 'ranged'],
  ['Drillshot FK7 Spray-and-Pray Augmentations', 'ranged'],
  ['Drillshot FK7 Sprayer Augmentations', 'ranged'],
  ['Drillshot FK7 Tactical Adjuster Augmentations', 'ranged'],
  ['Flamethrower Amplifier Augmentations', 'ranged'],
  ['Flamethrower Decimator Augmentations', 'ranged'],
  ['Flamethrower Nozzle Extension Augmentations', 'ranged'],
  ['Flamethrower Quickloader Augmentations', 'ranged'],
  ['Flamethrower Superheater Augmentations', 'ranged'],
  ['GRDA 44 Amplifier Augmentations', 'ranged'],
  ['GRDA 44 Expander Augmentations', 'ranged'],
  ['GRDA 44 Micro-Rigidity Coating Augmentations', 'ranged'],
  ['GRDA 44 Optimizer Augmentations', 'ranged'],
  ['GRDA 44 Sprayer Augmentations', 'ranged'],
  ['GRDA 44 Tactical Amplifier Augmentations', 'ranged'],
  ['Heavy Caliber Upgrade Augmentations', 'ranged'],
  ['JABAL Spitdart Amplifier Augmentations', 'ranged'],
  ['JABAL Spitdart Disruptive Coating Augmentations', 'ranged'],

  // Generic augmentations
  ['Protective Coating Augmentations', 'generic'],
];

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export const AUGMENT_ITEMS: ReadonlyArray<AugmentItem> = RAW_ITEMS.map(
  ([name, category], index) => ({
    id: `seed-${index}-${slugify(name)}`,
    name,
    category,
  }),
);
