import { Injectable } from '@angular/core';
import { ObtainedMap, TrackerStorageService } from '../tracker-storage.service';

export type { ObtainedMap } from '../tracker-storage.service';

@Injectable({ providedIn: 'root' })
export class UniqueTrackerStorageService {
  private readonly storageKey = 'dune-unique-tracker:obtained';

  constructor(private readonly storage: TrackerStorageService) {}

  load(): ObtainedMap {
    return this.storage.load(this.storageKey);
  }

  save(obtained: ObtainedMap): void {
    this.storage.save(this.storageKey, obtained);
  }
}
