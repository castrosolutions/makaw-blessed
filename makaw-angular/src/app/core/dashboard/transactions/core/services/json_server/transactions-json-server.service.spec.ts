import { TestBed } from '@angular/core/testing';

import { TransactionsJsonServerService } from './transactions-json-server.service';

describe('TransactionsJsonServerService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: TransactionsJsonServerService = TestBed.get(TransactionsJsonServerService);
    expect(service).toBeTruthy();
  });
});
