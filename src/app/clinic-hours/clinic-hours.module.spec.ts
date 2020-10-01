import { ClinicHoursModule } from './clinic-hours.module';

describe('ClinicHoursModule', () => {
  let clinicHoursModule: ClinicHoursModule;

  beforeEach(() => {
    clinicHoursModule = new ClinicHoursModule();
  });

  it('should create an instance', () => {
    expect(clinicHoursModule).toBeTruthy();
  });
});
