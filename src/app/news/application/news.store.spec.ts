import { TestBed } from '@angular/core/testing';

import { NewsStore } from './news.store';

describe('NewsStore', () => {
  let service: NewsStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewsStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
