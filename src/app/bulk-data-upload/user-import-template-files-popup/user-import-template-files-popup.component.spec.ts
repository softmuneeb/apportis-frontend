import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserImportTemplateFilesPopupComponent } from './user-import-template-files-popup.component';

describe('UserImportTemplateFilesPopupComponent', () => {
  let component: UserImportTemplateFilesPopupComponent;
  let fixture: ComponentFixture<UserImportTemplateFilesPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserImportTemplateFilesPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserImportTemplateFilesPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
