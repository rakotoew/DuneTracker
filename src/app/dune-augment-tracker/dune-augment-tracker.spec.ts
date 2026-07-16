import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DuneAugmentTracker } from './dune-augment-tracker';

describe('DuneAugmentTracker', () => {
  let component: DuneAugmentTracker;
  let fixture: ComponentFixture<DuneAugmentTracker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DuneAugmentTracker],
    }).compileComponents();

    fixture = TestBed.createComponent(DuneAugmentTracker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
