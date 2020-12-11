import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkDataUploadListComponent } from './bulk-data-upload-list.component';

describe('BulkDataUploadListComponent', () => {
  let component: BulkDataUploadListComponent;
  let fixture: ComponentFixture<BulkDataUploadListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BulkDataUploadListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkDataUploadListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
