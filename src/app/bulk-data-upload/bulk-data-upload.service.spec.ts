import { TestBed } from '@angular/core/testing';

import { BulkDataUploadService } from './bulk-data-upload.service';

describe('BulkDataUploadService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: BulkDataUploadService = TestBed.get(BulkDataUploadService);
    expect(service).toBeTruthy();
  });
});
