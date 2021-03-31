import { TestBed } from '@angular/core/testing';

import { ClinicianGuard } from './clinician.guard';

describe('ClinicianGuard', () => {
  let guard: ClinicianGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(ClinicianGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
