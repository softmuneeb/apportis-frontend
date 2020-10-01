import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicHoursComponent } from './clinic-hours.component';

describe('ClinicHoursComponent', () => {
  let component: ClinicHoursComponent;
  let fixture: ComponentFixture<ClinicHoursComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicHoursComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicHoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
