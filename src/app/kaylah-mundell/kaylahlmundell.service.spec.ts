import { TestBed } from '@angular/core/testing';

import { KaylahlmundellService } from './kaylahlmundell.service';

describe('KaylahlmundellService', () => {
  let service: KaylahlmundellService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KaylahlmundellService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
