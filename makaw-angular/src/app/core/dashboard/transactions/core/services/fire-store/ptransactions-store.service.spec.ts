import { TestBed } from '@angular/core/testing';

import { PtransactionsStoreService } from './ptransactions-store.service';

describe('PtransactionsStoreService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PtransactionsStoreService = TestBed.get(PtransactionsStoreService);
    expect(service).toBeTruthy();
  });
});
