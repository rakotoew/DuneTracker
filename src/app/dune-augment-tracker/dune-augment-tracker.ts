import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  AUGMENT_CATEGORIES,
  AugmentCategory,
  AugmentCategoryConfig,
  AugmentItem,
  augmentCategoryColor,
} from './augment-item.model';
import { AUGMENT_ITEMS } from './augment-item.data';
import { AugmentTrackerStorageService, ObtainedMap } from './augment-tracker-storage.service';
import { RouterLink } from '@angular/router';

type CategoryFilter = AugmentCategory | 'all';

interface CategoryStat {
  total: number;
  done: number;
}

const RING_RADIUS = 37;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

@Component({
  selector: 'app-dune-augment-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dune-augment-tracker.html',
  styleUrls: ['../tracker-theme.css', './dune-augment-tracker.css'],
})
export class DuneAugmentTrackerComponent implements OnInit {
  readonly items: ReadonlyArray<AugmentItem> = AUGMENT_ITEMS;
  readonly categories: ReadonlyArray<AugmentCategoryConfig> = AUGMENT_CATEGORIES;
  readonly ringRadius = RING_RADIUS;
  readonly ringCircumference = RING_CIRCUMFERENCE;

  obtained: ObtainedMap = {};

  activeCategory: CategoryFilter = 'all';
  query = '';
  hideObtained = false;

  constructor(private readonly storage: AugmentTrackerStorageService) {}

  ngOnInit(): void {
    this.obtained = this.storage.load();
  }

  get filteredItems(): AugmentItem[] {
    const search = this.query.trim().toLowerCase();

    return this.items
      .filter((item) => this.activeCategory === 'all' || item.category === this.activeCategory)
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

  isObtained(item: AugmentItem): boolean {
    return !!this.obtained[item.id];
  }

  toggleObtained(item: AugmentItem): void {
    this.obtained = { ...this.obtained, [item.id]: !this.obtained[item.id] };
    this.storage.save(this.obtained);
  }

  setCategory(category: CategoryFilter): void {
    this.activeCategory = category;
  }

  categoryLabel(category: AugmentCategory): string {
    return this.categories.find((c) => c.key === category)?.label ?? category;
  }

  categoryColor(category: AugmentCategory): string {
    return augmentCategoryColor(category);
  }

  trackByItemId(_index: number, item: AugmentItem): string {
    return item.id;
  }
}
