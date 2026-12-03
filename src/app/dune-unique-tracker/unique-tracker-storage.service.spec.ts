import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { TrackerStorageService } from '../tracker-storage.service';
import { UniqueTrackerStorageService } from './unique-tracker-storage.service';

describe('UniqueTrackerStorageService', () => {
  it('uses the unique-tracker storage key for loads and saves', () => {
    const storage = {
      load: vi.fn().mockReturnValue({ 'unique-item': true }),
      save: vi.fn(),
    };
    TestBed.configureTestingModule({
      providers: [
        UniqueTrackerStorageService,
        { provide: TrackerStorageService, useValue: storage },
      ],
    });

    const service = TestBed.inject(UniqueTrackerStorageService);
    const obtained = { 'unique-item': true };

    expect(service.load()).toEqual(obtained);
    service.save(obtained);
    expect(storage.load).toHaveBeenCalledWith('dune-unique-tracker:obtained');
    expect(storage.save).toHaveBeenCalledWith('dune-unique-tracker:obtained', obtained);
  });
});
