import { TestBed } from '@angular/core/testing';

import { OrgAdminGuard } from './org-admin.guard';

describe('OrgAdminGuard', () => {
  let guard: OrgAdminGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(OrgAdminGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
