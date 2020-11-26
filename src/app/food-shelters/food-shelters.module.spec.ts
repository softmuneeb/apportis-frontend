import { FoodSheltersModule } from './food-shelters.module';

describe('FoodSheltersModule', () => {
  let foodSheltersModule: FoodSheltersModule;

  beforeEach(() => {
    foodSheltersModule = new FoodSheltersModule();
  });

  it('should create an instance', () => {
    expect(foodSheltersModule).toBeTruthy();
  });
});
