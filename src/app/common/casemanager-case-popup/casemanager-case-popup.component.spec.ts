import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CasemanagerCasePopupComponent } from './casemanager-case-popup.component';

describe('CasemanagerCasePopupComponent', () => {
  let component: CasemanagerCasePopupComponent;
  let fixture: ComponentFixture<CasemanagerCasePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CasemanagerCasePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CasemanagerCasePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
