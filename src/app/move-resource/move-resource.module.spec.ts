import { MoveResourceModule } from './move-resource.module';

describe('MoveResourceModule', () => {
  let moveResourceModule: MoveResourceModule;

  beforeEach(() => {
    moveResourceModule = new MoveResourceModule();
  });

  it('should create an instance', () => {
    expect(moveResourceModule).toBeTruthy();
  });
});
