import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import {
  TrackerCategoryConfig,
  TrackerItem,
} from '../tracker.service';
import { ObtainedMap } from '../tracker-storage.service';
import { TrackerViewComponent, TrackerViewModel } from './tracker-view.component';

type ViewItem = TrackerItem<'weapon' | 'tool'> & { tier?: number };

describe('TrackerViewComponent', () => {
  let fixture: ComponentFixture<TrackerViewComponent>;
  let model: TrackerViewModel;
  const items: ViewItem[] = [
    { id: 'blade', name: 'Dart Blade', category: 'weapon', tier: 2 },
    { id: 'scanner', name: 'Field Scanner', category: 'tool' },
  ];
  const categories: TrackerCategoryConfig<'weapon' | 'tool'>[] = [
    { key: 'weapon', label: 'Weapons', glyph: 'W' },
    { key: 'tool', label: 'Tools', glyph: 'T' },
  ];
  let obtained: ObtainedMap;

  beforeEach(async () => {
    obtained = {};
    model = {
      items,
      get filteredItems() {
        return items.filter((item) => !this.hideObtained || !obtained[item.id]);
      },
      categories,
      get overallStat() {
        return { total: items.length, done: Object.values(obtained).filter(Boolean).length };
      },
      get overallPercent() {
        return Math.floor((this.overallStat.done / this.overallStat.total) * 100);
      },
      ringRadius: 37,
      ringCircumference: 2 * Math.PI * 37,
      get ringOffset() {
        return this.ringCircumference * (1 - this.overallPercent / 100);
      },
      tiers: [2],
      obtained,
      activeCategory: 'all',
      query: '',
      hideObtained: false,
      tierFilter: 'all',
      statFor: (category) => ({
        total: category === 'all' ? items.length : items.filter((item) => item.category === category).length,
        done: 0,
      }),
      isObtained: (item) => Boolean(obtained[item.id]),
      toggleObtained: (item) => {
        obtained[item.id] = !obtained[item.id];
      },
      setCategory: (category) => {
        model.activeCategory = category;
      },
      categoryLabel: (category) => categories.find((item) => item.key === category)?.label ?? category,
      trackByItemId: (_index, item) => item.id,
    };

    await TestBed.configureTestingModule({
      imports: [TrackerViewComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(TrackerViewComponent);
    fixture.componentRef.setInput('tracker', model);
    fixture.componentRef.setInput('title', 'Test Tracker');
    fixture.componentRef.setInput('subtitle', 'Track test items');
    fixture.componentRef.setInput('itemPluralLabel', 'items');
    fixture.detectChanges();
  });

  it('renders the tracker title, progress, categories and items', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('Test Tracker');
    expect(element.querySelector('.tracker__ring-percent')?.textContent).toContain('0%');
    expect(element.querySelectorAll('.tracker__tab')).toHaveLength(3);
    expect(element.querySelectorAll('.tracker__card')).toHaveLength(2);
    expect(element.querySelector('.tracker__tier-badge')?.textContent).toContain('T2');
  });

  it('routes category selection and item toggles through the tracker model', () => {
    const element = fixture.nativeElement as HTMLElement;
    const toolTab = Array.from(element.querySelectorAll<HTMLButtonElement>('.tracker__tab'))
      .find((button) => button.textContent?.includes('Tools'))!;
    toolTab.click();
    element.querySelector<HTMLElement>('.tracker__card')!.click();

    expect(model.activeCategory).toBe('tool');
    expect(obtained['blade']).toBe(true);
  });

  it('binds search and hide-obtained controls to the tracker model', () => {
    const element = fixture.nativeElement as HTMLElement;
    const search = element.querySelector<HTMLInputElement>('.tracker__input--search')!;
    search.value = 'scanner';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(model.query).toBe('scanner');
    const hideObtained = element.querySelector<HTMLInputElement>('input[type="checkbox"]')!;
    hideObtained.checked = true;
    hideObtained.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(model.hideObtained).toBe(true);
  });
});
