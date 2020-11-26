import { TestBed } from '@angular/core/testing';

import { FoodSheltersService } from './food-shelters.service';

describe('FoodSheltersService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: FoodSheltersService = TestBed.get(FoodSheltersService);
    expect(service).toBeTruthy();
  });
});
