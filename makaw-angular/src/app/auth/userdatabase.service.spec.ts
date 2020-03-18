import { TestBed } from '@angular/core/testing';

import { UserdatabaseService } from './userdatabase.service';

describe('UserdatabaseService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: UserdatabaseService = TestBed.get(UserdatabaseService);
    expect(service).toBeTruthy();
  });
});
