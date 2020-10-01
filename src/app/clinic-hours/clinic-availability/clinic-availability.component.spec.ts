import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicAvailabilityComponent } from './clinic-availability.component';

describe('ClinicAvailabilityComponent', () => {
  let component: ClinicAvailabilityComponent;
  let fixture: ComponentFixture<ClinicAvailabilityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicAvailabilityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicAvailabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
