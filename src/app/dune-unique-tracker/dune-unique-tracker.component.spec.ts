import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { TrackerStorageService } from '../tracker-storage.service';
import { DuneUniqueTrackerComponent } from './dune-unique-tracker.component';

describe('DuneUniqueTrackerComponent', () => {
  let component: DuneUniqueTrackerComponent;
  let fixture: ComponentFixture<DuneUniqueTrackerComponent>;
  let storage: { load: ReturnType<typeof vi.fn>; save: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    storage = {
      load: vi.fn().mockReturnValue({}),
      save: vi.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [DuneUniqueTrackerComponent],
      providers: [
        provideRouter([]),
        { provide: TrackerStorageService, useValue: storage },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DuneUniqueTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads its progress and exposes itself as the shared view model', () => {
    expect(storage.load).toHaveBeenCalledWith('dune-unique-tracker:obtained');
    expect(component.trackerView).toBe(component);
    expect(component.tiers).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('filters items by tier and composes tier filtering with search', () => {
    component.tierFilter = 2;
    expect(component.filteredItems.length).toBeGreaterThan(0);
    expect(component.filteredItems.every((item) => item.tier === 2)).toBe(true);

    component.query = 'hajra';
    expect(component.filteredItems.length).toBeGreaterThan(0);
    expect(component.filteredItems.every((item) => item.tier === 2 && item.name.toLowerCase().includes('hajra'))).toBe(true);
  });
});
