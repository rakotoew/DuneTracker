import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { TrackerStorageService } from '../tracker-storage.service';
import { AugmentTrackerStorageService } from './augment-tracker-storage.service';

describe('AugmentTrackerStorageService', () => {
  it('uses the augment-tracker storage key for loads and saves', () => {
    const storage = {
      load: vi.fn().mockReturnValue({ 'augment-item': true }),
      save: vi.fn(),
    };
    TestBed.configureTestingModule({
      providers: [
        AugmentTrackerStorageService,
        { provide: TrackerStorageService, useValue: storage },
      ],
    });

    const service = TestBed.inject(AugmentTrackerStorageService);
    const obtained = { 'augment-item': true };

    expect(service.load()).toEqual(obtained);
    service.save(obtained);
    expect(storage.load).toHaveBeenCalledWith('dune-augment-tracker:obtained');
    expect(storage.save).toHaveBeenCalledWith('dune-augment-tracker:obtained', obtained);
  });
});
