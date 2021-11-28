import { TestBed } from '@angular/core/testing';

import { FoxreferalService } from './foxreferal.service';

describe('FoxreferalService', () => {
  let service: FoxreferalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoxreferalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
