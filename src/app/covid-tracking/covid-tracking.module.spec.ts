import { CovidTrackingModule } from './covid-tracking.module';

describe('CovidTrackingModule', () => {
  let covidTrackingModule: CovidTrackingModule;

  beforeEach(() => {
    covidTrackingModule = new CovidTrackingModule();
  });

  it('should create an instance', () => {
    expect(covidTrackingModule).toBeTruthy();
  });
});
