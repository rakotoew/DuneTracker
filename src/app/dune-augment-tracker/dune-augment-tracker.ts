import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  AUGMENT_CATEGORIES,
  AugmentCategory,
  AugmentItem,
  augmentCategoryColor,
} from './augment-item.model';
import { AUGMENT_ITEMS } from './augment-item.data';
import { TrackerBaseComponent } from '../tracker.service';

@Component({
  selector: 'app-dune-augment-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dune-augment-tracker.html',
  styleUrls: ['../tracker-theme.css', './dune-augment-tracker.css'],
})
export class DuneAugmentTrackerComponent
  extends TrackerBaseComponent<AugmentItem, AugmentCategory>
  implements OnInit
{
  constructor() {
    super(AUGMENT_ITEMS, AUGMENT_CATEGORIES, 'dune-augment-tracker:obtained');
  }

  categoryColor(category: AugmentCategory): string {
    return augmentCategoryColor(category);
  }

}
