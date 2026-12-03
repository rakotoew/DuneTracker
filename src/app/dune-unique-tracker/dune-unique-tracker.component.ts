import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  CATEGORIES,
  UniqueCategory,
  UniqueItem,
  tierColor,
} from './unique-item.model';
import { UNIQUE_ITEMS } from './unique-items.data';
import { TrackerBaseComponent } from '../tracker.service';

const TIERS = [1, 2, 3, 4, 5, 6] as const;

@Component({
  selector: 'app-dune-unique-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dune-unique-tracker.component.html',
  styleUrls: ['./dune-unique-tracker.component.css', '../tracker-theme.css'],
})
export class DuneUniqueTrackerComponent
  extends TrackerBaseComponent<UniqueItem, UniqueCategory>
  implements OnInit
{
  readonly tiers = TIERS;
  tierFilter: number | 'all' = 'all';

  constructor() {
    super(UNIQUE_ITEMS, CATEGORIES, 'dune-unique-tracker:obtained');
  }

  protected override matchesAdditionalFilter(item: UniqueItem): boolean {
    return this.tierFilter === 'all' || item.tier === this.tierFilter;
  }

  tierColor(tier: number): string {
    return tierColor(tier);
  }

}
