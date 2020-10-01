import { TestBed } from '@angular/core/testing';

import { ClinicHoursService } from './clinic-hours.service';

describe('ClinicHoursService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ClinicHoursService = TestBed.get(ClinicHoursService);
    expect(service).toBeTruthy();
  });
});
