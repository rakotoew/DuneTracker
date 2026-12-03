import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CategoryStat, TrackerCategoryConfig, TrackerItem } from '../tracker.service';
import { ObtainedMap } from '../tracker-storage.service';

interface TrackerViewItem extends TrackerItem<string> {
  tier?: number;
}

export interface TrackerViewModel {
  readonly items: ReadonlyArray<TrackerViewItem>;
  readonly filteredItems: ReadonlyArray<TrackerViewItem>;
  readonly categories: ReadonlyArray<TrackerCategoryConfig<string>>;
  readonly overallStat: CategoryStat;
  readonly overallPercent: number;
  readonly ringRadius: number;
  readonly ringCircumference: number;
  readonly ringOffset: number;
  readonly tiers?: ReadonlyArray<number>;
  obtained: ObtainedMap;
  activeCategory: string;
  query: string;
  hideObtained: boolean;
  tierFilter?: number | 'all';
  statFor(category: string): CategoryStat;
  isObtained(item: TrackerViewItem): boolean;
  toggleObtained(item: TrackerViewItem): void;
  setCategory(category: string): void;
  categoryLabel(category: string): string;
  trackByItemId(index: number, item: TrackerViewItem): string;
}

@Component({
  selector: 'app-tracker-view',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tracker-view.component.html',
  styleUrls: ['./tracker-view.component.css', '../tracker-theme.css'],
})
export class TrackerViewComponent {
  @Input({ required: true }) tracker!: TrackerViewModel;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) subtitle!: string;
  @Input({ required: true }) itemPluralLabel!: string;
  @Input() categoryColors: Readonly<Record<string, string>> = {};
  @Input() tierColors: Readonly<Record<number, string>> = {};
}
