import { ResourceCategoryListModule } from './resource-category-list.module';

describe('ResourceCategoryListModule', () => {
  let resourceCategoryListModule: ResourceCategoryListModule;

  beforeEach(() => {
    resourceCategoryListModule = new ResourceCategoryListModule();
  });

  it('should create an instance', () => {
    expect(resourceCategoryListModule).toBeTruthy();
  });
});
