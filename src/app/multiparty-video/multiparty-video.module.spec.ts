import { MultipartyVideoModule } from './multiparty-video.module';

describe('MultipartyVideoModule', () => {
  let multipartyVideoModule: MultipartyVideoModule;

  beforeEach(() => {
    multipartyVideoModule = new MultipartyVideoModule();
  });

  it('should create an instance', () => {
    expect(multipartyVideoModule).toBeTruthy();
  });
});
