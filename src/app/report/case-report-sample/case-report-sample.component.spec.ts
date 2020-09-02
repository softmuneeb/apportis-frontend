import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseReportSampleComponent } from './case-report-sample.component';

describe('CaseReportSampleComponent', () => {
  let component: CaseReportSampleComponent;
  let fixture: ComponentFixture<CaseReportSampleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaseReportSampleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaseReportSampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
