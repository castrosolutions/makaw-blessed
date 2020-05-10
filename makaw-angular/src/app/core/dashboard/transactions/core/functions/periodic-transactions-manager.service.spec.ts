import { TestBed } from '@angular/core/testing';

import { PeriodicTransactionsManagerService } from './periodic-transactions-manager.service';

describe('PeriodicTransactionsManagerService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PeriodicTransactionsManagerService = TestBed.get(PeriodicTransactionsManagerService);
    expect(service).toBeTruthy();
  });
});
