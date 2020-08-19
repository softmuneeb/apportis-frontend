import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseManagerReportComponent } from './case-manager-report.component';

describe('CaseManagerReportComponent', () => {
  let component: CaseManagerReportComponent;
  let fixture: ComponentFixture<CaseManagerReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaseManagerReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaseManagerReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
