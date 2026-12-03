import { Directive, inject, OnInit } from '@angular/core';
import { ObtainedMap, TrackerStorageService } from './tracker-storage.service';

export interface TrackerItem<Category extends string = string> {
  id: string;
  name: string;
  category: Category;
}

export interface TrackerCategoryConfig<Category extends string = string> {
  key: Category;
  label: string;
  glyph: string;
}

export interface CategoryStat {
  total: number;
  done: number;
}

@Directive()
export abstract class TrackerBaseComponent<
  Item extends TrackerItem<Category>,
  Category extends string,
> implements OnInit {
  private readonly storage = inject(TrackerStorageService);
  readonly ringRadius = 37;
  readonly ringCircumference = 2 * Math.PI * this.ringRadius;

  obtained: ObtainedMap = {};
  activeCategory: string = 'all';
  query = '';
  hideObtained = false;

  constructor(
    readonly items: ReadonlyArray<Item>,
    readonly categories: ReadonlyArray<TrackerCategoryConfig<Category>>,
    private readonly storageKey: string,
  ) {}

  ngOnInit(): void {
    this.obtained = this.storage.load(this.storageKey);
  }

  get filteredItems(): Item[] {
    const search = this.query.trim().toLowerCase();

    return this.items
      .filter((item) => this.activeCategory === 'all' || item.category === this.activeCategory)
      .filter((item) => !search || item.name.toLowerCase().includes(search))
      .filter((item) => !this.hideObtained || !this.obtained[item.id])
      .filter((item) => this.matchesAdditionalFilter(item))
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  protected matchesAdditionalFilter(_item: Item): boolean {
    return true;
  }

  get overallStat(): CategoryStat {
    return this.items.reduce<CategoryStat>(
      (acc, item) => ({
        total: acc.total + 1,
        done: acc.done + (this.obtained[item.id] ? 1 : 0),
      }),
      { total: 0, done: 0 },
    );
  }

  get overallPercent(): number {
    const { total, done } = this.overallStat;
    return total ? Math.floor((done / total) * 100) : 0;
  }

  get ringOffset(): number {
    return this.ringCircumference * (1 - this.overallPercent / 100);
  }

  statFor(category: string): CategoryStat {
    if (category === 'all') {
      return this.overallStat;
    }
    return this.items.reduce<CategoryStat>(
      (acc, item) => {
        if (item.category !== category) return acc;
        return {
          total: acc.total + 1,
          done: acc.done + (this.obtained[item.id] ? 1 : 0),
        };
      },
      { total: 0, done: 0 },
    );
  }

  isObtained(item: TrackerItem<Category>): boolean {
    return this.obtained[item.id];
  }

  toggleObtained(item: TrackerItem<Category>): void {
    this.obtained = { ...this.obtained, [item.id]: !this.obtained[item.id] };
    this.storage.save(this.storageKey, this.obtained);
  }

  setCategory(category: string): void {
    this.activeCategory = category;
  }

  categoryLabel(category: string): string {
    return this.categories.find((item) => item.key === category)?.label ?? category;
  }

  trackByItemId(_index: number, item: TrackerItem<Category>): string {
    return item.id;
  }
}
