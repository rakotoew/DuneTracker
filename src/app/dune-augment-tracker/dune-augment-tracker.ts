import { Component, OnInit } from '@angular/core';

import {
  AUGMENT_CATEGORIES,
  AugmentCategory,
  AugmentItem,
  AUGMENT_CATEGORY_COLORS,
} from './augment-item.model';
import { AUGMENT_ITEMS } from './augment-item.data';
import { TrackerViewComponent, TrackerViewModel } from '../tracker-general-component/tracker-view.component';
import { TrackerBaseComponent } from '../tracker.service';

@Component({
  selector: 'app-dune-augment-tracker',
  standalone: true,
  imports: [TrackerViewComponent],
  templateUrl: './dune-augment-tracker.html',
})
export class DuneAugmentTrackerComponent
  extends TrackerBaseComponent<AugmentItem, AugmentCategory>
  implements OnInit
{
  readonly categoryColors = AUGMENT_CATEGORY_COLORS;

  constructor() {
    super(AUGMENT_ITEMS, AUGMENT_CATEGORIES, 'dune-augment-tracker:obtained');
  }

  get trackerView(): TrackerViewModel {
    return this;
  }
}
