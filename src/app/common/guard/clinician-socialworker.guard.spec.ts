import { TestBed } from '@angular/core/testing';

import { ClinicianSocialworkerGuard } from './clinician-socialworker.guard';

describe('ClinicianSocialworkerGuard', () => {
  let guard: ClinicianSocialworkerGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(ClinicianSocialworkerGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
