import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AdminService } from '../user/admin.service';
import { Role } from './role';

describe('Community Partner Role Tests', () => {
  let httpMock: HttpTestingController;
  let adminService: AdminService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AdminService]
    });

    httpMock = TestBed.inject(HttpTestingController);
    adminService = TestBed.inject(AdminService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should have Community Partner role defined', () => {
    expect(Role.CommunityPartner).toBe('Community Partner');
  });

  it('should be able to fetch roles including Community Partner', () => {
    const mockRoles = [
      { application_role_id: 1, role_name: 'Organization Admin' },
      { application_role_id: 2, role_name: 'Clinic Admin' },
      { application_role_id: 3, role_name: 'Community Partner' }
    ];

    adminService.getApplicationRole().subscribe(roles => {
      expect(roles).toBeTruthy();
      expect(roles.length).toBe(3);
      const communityPartnerRole = roles.find(r => r.role_name === 'Community Partner');
      expect(communityPartnerRole).toBeTruthy();
      expect(communityPartnerRole.role_name).toBe('Community Partner');
    });

    const req = httpMock.expectOne(request => request.url.includes('api/role'));
    expect(req.request.method).toBe('GET');
    req.flush(mockRoles);
  });
});
