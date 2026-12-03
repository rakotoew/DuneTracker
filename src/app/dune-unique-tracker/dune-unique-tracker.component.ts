import { Component, OnInit } from '@angular/core';

import {
  CATEGORIES,
  UniqueCategory,
  UniqueItem,
  TIER_COLORS,
} from './unique-item.model';
import { UNIQUE_ITEMS } from './unique-items.data';
import { TrackerViewComponent, TrackerViewModel } from '../tracker-general-component/tracker-view.component';
import { TrackerBaseComponent } from '../tracker.service';

const TIERS = [1, 2, 3, 4, 5, 6] as const;

@Component({
  selector: 'app-dune-unique-tracker',
  standalone: true,
  imports: [TrackerViewComponent],
  templateUrl: './dune-unique-tracker.component.html',
})
export class DuneUniqueTrackerComponent
  extends TrackerBaseComponent<UniqueItem, UniqueCategory>
  implements OnInit
{
  readonly tiers = TIERS;
  readonly tierColors = TIER_COLORS;
  tierFilter: number | 'all' = 'all';

  constructor() {
    super(UNIQUE_ITEMS, CATEGORIES, 'dune-unique-tracker:obtained');
  }

  protected override matchesAdditionalFilter(item: UniqueItem): boolean {
    return this.tierFilter === 'all' || item.tier === this.tierFilter;
  }

  get trackerView(): TrackerViewModel {
    return this;
  }
}
