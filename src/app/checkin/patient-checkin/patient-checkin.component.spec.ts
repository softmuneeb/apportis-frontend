import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientCheckinComponent } from './patient-checkin.component';

describe('PatientCheckinComponent', () => {
  let component: PatientCheckinComponent;
  let fixture: ComponentFixture<PatientCheckinComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PatientCheckinComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientCheckinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
