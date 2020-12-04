import { TestBed } from '@angular/core/testing';

import { CovidTrackingService } from './covid-tracking.service';

describe('CovidTrackingService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CovidTrackingService = TestBed.get(CovidTrackingService);
    expect(service).toBeTruthy();
  });
});
