import { Injectable } from '@angular/core';

export type ObtainedMap = Record<string, boolean>;

@Injectable({ providedIn: 'root' })
export class TrackerStorageService {
  load(storageKey: string): ObtainedMap {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as ObtainedMap) : {};
    } catch {
      return {};
    }
  }

  save(storageKey: string, obtained: ObtainedMap): void {
    try {
      localStorage.setItem(storageKey, JSON.stringify(obtained));
    } catch {
      // Storage can be unavailable (for example, in private browsing).
    }
  }
}
