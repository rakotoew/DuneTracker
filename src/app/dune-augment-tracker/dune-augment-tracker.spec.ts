import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DuneAugmentTrackerComponent } from './dune-augment-tracker';

describe('DuneAugmentTrackerComponent', () => {
  let component: DuneAugmentTrackerComponent;
  let fixture: ComponentFixture<DuneAugmentTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DuneAugmentTrackerComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DuneAugmentTrackerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
