import { Injectable } from '@angular/core';

export type ObtainedMap = Record<string, boolean>;

@Injectable({ providedIn: 'root' })
export class AugmentTrackerStorageService {
  private readonly storageKey = 'dune-augment-tracker:obtained';

  load(): ObtainedMap {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as ObtainedMap) : {};
    } catch {
      return {};
    }
  }

  save(obtained: ObtainedMap): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(obtained));
    } catch {
      // Storage can fail (quota, private browsing, etc.) — fail silently,
      // the in-memory state still works for the current session.
    }
  }
}
