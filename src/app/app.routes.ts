import { Routes } from '@angular/router';
import {DuneUniqueTrackerComponent} from './dune-unique-tracker/dune-unique-tracker.component';
import { DuneAugmentTracker } from './dune-augment-tracker/dune-augment-tracker';

export const routes: Routes = [
  {path: '', component: DuneUniqueTrackerComponent},
  {path: 'uniques', component: DuneUniqueTrackerComponent},
  {path: 'augments', component: DuneAugmentTracker}
];
