import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { TrackerBaseComponent, TrackerCategoryConfig, TrackerItem } from './tracker.service';
import { TrackerStorageService } from './tracker-storage.service';

type TestCategory = 'weapon' | 'tool';
type TestItem = TrackerItem<TestCategory>;

const items: TestItem[] = [
  { id: 'zeta', name: 'Zeta Blade', category: 'weapon' },
  { id: 'alpha', name: 'Alpha Blade', category: 'weapon' },
  { id: 'scanner', name: 'Field Scanner', category: 'tool' },
];
const categories: TrackerCategoryConfig<TestCategory>[] = [
  { key: 'weapon', label: 'Weapons', glyph: 'W' },
  { key: 'tool', label: 'Tools', glyph: 'T' },
];

@Component({ standalone: true, template: '' })
class TestTrackerComponent extends TrackerBaseComponent<TestItem, TestCategory> {
  constructor() {
    super(items, categories, 'test-tracker');
  }
}

describe('TrackerBaseComponent', () => {
  let fixture: ComponentFixture<TestTrackerComponent>;
  let storage: { load: ReturnType<typeof vi.fn>; save: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    storage = {
      load: vi.fn().mockReturnValue({ alpha: true }),
      save: vi.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [TestTrackerComponent],
      providers: [{ provide: TrackerStorageService, useValue: storage }],
    }).compileComponents();
    fixture = TestBed.createComponent(TestTrackerComponent);
    fixture.detectChanges();
  });

  it('loads obtained items from storage on initialization', () => {
    expect(storage.load).toHaveBeenCalledWith('test-tracker');
    expect(fixture.componentInstance.obtained).toEqual({ alpha: true });
  });

  it('combines category, case-insensitive search, obtained and additional filters, then sorts', () => {
    const tracker = fixture.componentInstance;
    tracker.query = ' blade ';
    expect(tracker.filteredItems.map((item) => item.id)).toEqual(['alpha', 'zeta']);

    tracker.activeCategory = 'weapon';
    tracker.hideObtained = true;
    expect(tracker.filteredItems.map((item) => item.id)).toEqual(['zeta']);
  });

  it('calculates overall, category and empty-category progress', () => {
    const tracker = fixture.componentInstance;
    tracker.obtained = { alpha: true, scanner: true };

    expect(tracker.overallStat).toEqual({ total: 3, done: 2 });
    expect(tracker.overallPercent).toBe(66);
    expect(tracker.ringOffset).toBeCloseTo(tracker.ringCircumference * (1 - 0.66));
    expect(tracker.statFor('weapon')).toEqual({ total: 2, done: 1 });
    expect(tracker.statFor('missing')).toEqual({ total: 0, done: 0 });
  });

  it('toggles an item immutably and saves the updated map', () => {
    const tracker = fixture.componentInstance;
    const previous = tracker.obtained;
    tracker.toggleObtained(items[1]);

    expect(tracker.obtained).toEqual({ alpha: false });
    expect(tracker.obtained).not.toBe(previous);
    expect(storage.save).toHaveBeenCalledWith('test-tracker', { alpha: false });
  });

  it('provides category labels, category selection and stable item tracking', () => {
    const tracker = fixture.componentInstance;
    tracker.setCategory('tool');

    expect(tracker.activeCategory).toBe('tool');
    expect(tracker.categoryLabel('weapon')).toBe('Weapons');
    expect(tracker.categoryLabel('unknown')).toBe('unknown');
    expect(tracker.trackByItemId(0, items[2])).toBe('scanner');
    expect(tracker.isObtained(items[1])).toBe(true);
  });
});
