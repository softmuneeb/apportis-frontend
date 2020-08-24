import { EmailConfigModule } from './email-config.module';

describe('EmailConfigModule', () => {
  let emailConfigModule: EmailConfigModule;

  beforeEach(() => {
    emailConfigModule = new EmailConfigModule();
  });

  it('should create an instance', () => {
    expect(emailConfigModule).toBeTruthy();
  });
});
