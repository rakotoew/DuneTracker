import { DuneAugmentTrackerComponent } from './dune-augment-tracker/dune-augment-tracker';
import { DuneUniqueTrackerComponent } from './dune-unique-tracker/dune-unique-tracker.component';
import { routes } from './app.routes';

describe('app routes', () => {
  it('routes the home and uniques paths to the unique tracker', () => {
    expect(routes.find(({ path }) => path === '')?.component).toBe(DuneUniqueTrackerComponent);
    expect(routes.find(({ path }) => path === 'uniques')?.component).toBe(DuneUniqueTrackerComponent);
  });

  it('routes augmentations to the augment tracker', () => {
    expect(routes.find(({ path }) => path === 'augments')?.component).toBe(DuneAugmentTrackerComponent);
  });
});
