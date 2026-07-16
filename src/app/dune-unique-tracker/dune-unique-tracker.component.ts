import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  CATEGORIES,
  CategoryConfig,
  UniqueCategory,
  UniqueItem,
  tierColor,
} from './unique-item.model';
import { UNIQUE_ITEMS } from './unique-items.data';
import {
  ObtainedMap,
  UniqueTrackerStorageService,
} from './unique-tracker-storage.service';
import { RouterLink } from '@angular/router';

type CategoryFilter = UniqueCategory | 'all';

interface CategoryStat {
  total: number;
  done: number;
}

const TIERS = [1, 2, 3, 4, 5, 6] as const;
const RING_RADIUS = 37;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

@Component({
  selector: 'app-dune-unique-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dune-unique-tracker.component.html',
  styleUrls: ['./dune-unique-tracker.component.css', '../tracker-theme.css'],
})
export class DuneUniqueTrackerComponent implements OnInit {
  readonly items: ReadonlyArray<UniqueItem> = UNIQUE_ITEMS;
  readonly categories: ReadonlyArray<CategoryConfig> = CATEGORIES;
  readonly tiers = TIERS;
  readonly ringRadius = RING_RADIUS;
  readonly ringCircumference = RING_CIRCUMFERENCE;

  obtained: ObtainedMap = {};

  activeCategory: CategoryFilter = 'all';
  query = '';
  tierFilter: number | 'all' = 'all';
  hideObtained = false;

  constructor(private readonly storage: UniqueTrackerStorageService) {}

  ngOnInit(): void {
    this.obtained = this.storage.load();
  }

  get filteredItems(): UniqueItem[] {
    const search = this.query.trim().toLowerCase();

    return this.items
      .filter((item) => this.activeCategory === 'all' || item.category === this.activeCategory)
      .filter((item) => this.tierFilter === 'all' || item.tier === this.tierFilter)
      .filter((item) => !search || item.name.toLowerCase().includes(search))
      .filter((item) => !this.hideObtained || !this.obtained[item.id])
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name));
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

  statFor(category: CategoryFilter): CategoryStat {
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

  isObtained(item: UniqueItem): boolean {
    return !!this.obtained[item.id];
  }

  toggleObtained(item: UniqueItem): void {
    this.obtained = { ...this.obtained, [item.id]: !this.obtained[item.id] };
    this.storage.save(this.obtained);
  }

  setCategory(category: CategoryFilter): void {
    this.activeCategory = category;
  }

  tierColor(tier: number): string {
    return tierColor(tier);
  }

  categoryLabel(category: UniqueCategory): string {
    return this.categories.find((c) => c.key === category)?.label ?? category;
  }

  trackByItemId(_index: number, item: UniqueItem): string {
    return item.id;
  }
}
