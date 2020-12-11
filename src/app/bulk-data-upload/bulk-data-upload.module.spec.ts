import { BulkDataUploadModule } from './bulk-data-upload.module';

describe('BulkDataUploadModule', () => {
  let bulkDataUploadModule: BulkDataUploadModule;

  beforeEach(() => {
    bulkDataUploadModule = new BulkDataUploadModule();
  });

  it('should create an instance', () => {
    expect(bulkDataUploadModule).toBeTruthy();
  });
});
