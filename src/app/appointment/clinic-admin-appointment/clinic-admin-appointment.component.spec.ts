import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicAdminAppointmentComponent } from './clinic-admin-appointment.component';

describe('ClinicAdminAppointmentComponent', () => {
  let component: ClinicAdminAppointmentComponent;
  let fixture: ComponentFixture<ClinicAdminAppointmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicAdminAppointmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicAdminAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
