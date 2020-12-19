import { TestBed } from '@angular/core/testing';

import { MoveResourceService } from './move-resource.service';

describe('MoveResourceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: MoveResourceService = TestBed.get(MoveResourceService);
    expect(service).toBeTruthy();
  });
});
