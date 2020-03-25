import { TestBed } from '@angular/core/testing';

import { TransactionsDatabaseService } from './transactions-database.service';

describe('TransactionsDatabaseService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: TransactionsDatabaseService = TestBed.get(TransactionsDatabaseService);
    expect(service).toBeTruthy();
  });
});
