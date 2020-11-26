import { CountyEmergencyInfoModule } from './county-emergency-info.module';

describe('CountyEmergencyInfoModule', () => {
  let countyEmergencyInfoModule: CountyEmergencyInfoModule;

  beforeEach(() => {
    countyEmergencyInfoModule = new CountyEmergencyInfoModule();
  });

  it('should create an instance', () => {
    expect(countyEmergencyInfoModule).toBeTruthy();
  });
});
