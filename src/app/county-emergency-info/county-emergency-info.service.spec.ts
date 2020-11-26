import { TestBed } from '@angular/core/testing';

import { CountyEmergencyInfoService } from './county-emergency-info.service';

describe('CountyEmergencyInfoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CountyEmergencyInfoService = TestBed.get(CountyEmergencyInfoService);
    expect(service).toBeTruthy();
  });
});
