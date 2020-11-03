import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientCheckinCasemanagementComponent } from './patient-checkin-casemanagement.component';

describe('PatientCheckinCasemanagementComponent', () => {
  let component: PatientCheckinCasemanagementComponent;
  let fixture: ComponentFixture<PatientCheckinCasemanagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PatientCheckinCasemanagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientCheckinCasemanagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
