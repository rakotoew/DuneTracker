import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { TrackerStorageService } from './tracker-storage.service';

describe('TrackerStorageService', () => {
  let service: TrackerStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrackerStorageService);
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns an empty map when no value has been saved', () => {
    expect(service.load('missing')).toEqual({});
  });

  it('loads saved JSON and returns an empty map for malformed JSON', () => {
    localStorage.setItem('saved', '{"item-a":true}');
    localStorage.setItem('malformed', '{');

    expect(service.load('saved')).toEqual({ 'item-a': true });
    expect(service.load('malformed')).toEqual({});
  });

  it('saves the obtained map as JSON', () => {
    service.save('saved', { 'item-a': true });

    expect(localStorage.getItem('saved')).toBe('{"item-a":true}');
  });

  it('returns an empty map when browser storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(service.load('saved')).toEqual({});
  });

  it('does not throw when browser storage cannot be written', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(() => service.save('saved', { 'item-a': true })).not.toThrow();
  });
});
