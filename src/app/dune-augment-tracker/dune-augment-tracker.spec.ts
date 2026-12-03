import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { TrackerStorageService } from '../tracker-storage.service';
import { DuneAugmentTrackerComponent } from './dune-augment-tracker';

describe('DuneAugmentTrackerComponent', () => {
  let component: DuneAugmentTrackerComponent;
  let fixture: ComponentFixture<DuneAugmentTrackerComponent>;
  let storage: { load: ReturnType<typeof vi.fn>; save: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    storage = {
      load: vi.fn().mockReturnValue({}),
      save: vi.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [DuneAugmentTrackerComponent],
      providers: [
        provideRouter([]),
        { provide: TrackerStorageService, useValue: storage },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DuneAugmentTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('loads its progress and exposes itself as the shared view model', () => {
    expect(component).toBeTruthy();
    expect(storage.load).toHaveBeenCalledWith('dune-augment-tracker:obtained');
    expect(component.trackerView).toBe(component);
  });

  it('filters augmentations by category and search', () => {
    component.setCategory('tool');
    expect(component.filteredItems.length).toBeGreaterThan(0);
    expect(component.filteredItems.every((item) => item.category === 'tool')).toBe(true);

    component.query = 'regulator';
    expect(component.filteredItems.length).toBeGreaterThan(0);
    expect(component.filteredItems.every((item) => item.name.toLowerCase().includes('regulator'))).toBe(true);
  });

  it('persists toggled progress', () => {
    const item = component.items[0];
    component.toggleObtained(item);

    expect(storage.save).toHaveBeenCalledWith('dune-augment-tracker:obtained', {
      [item.id]: true,
    });
  });
});
