import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicianSignupComponent } from './clinician-signup.component';

describe('ClinicianSignupComponent', () => {
  let component: ClinicianSignupComponent;
  let fixture: ComponentFixture<ClinicianSignupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicianSignupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicianSignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
