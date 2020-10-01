import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicSchedulePopupComponent } from './clinic-schedule-popup.component';

describe('ClinicSchedulePopupComponent', () => {
  let component: ClinicSchedulePopupComponent;
  let fixture: ComponentFixture<ClinicSchedulePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicSchedulePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicSchedulePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
