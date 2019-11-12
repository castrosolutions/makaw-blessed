import { TestBed } from '@angular/core/testing';

import { NavbarLoaderService } from './navbar-loader.service';

describe('NavbarLoaderService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: NavbarLoaderService = TestBed.get(NavbarLoaderService);
    expect(service).toBeTruthy();
  });
});
