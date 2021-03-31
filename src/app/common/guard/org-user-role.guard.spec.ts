import { TestBed } from '@angular/core/testing';

import { OrgUserRoleGuard } from './org-user-role.guard';

describe('OrgUserRoleGuard', () => {
  let guard: OrgUserRoleGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(OrgUserRoleGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
