import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicianSignupFormComponent } from './clinician-signup-form.component';

describe('ClinicianSignupFormComponent', () => {
  let component: ClinicianSignupFormComponent;
  let fixture: ComponentFixture<ClinicianSignupFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicianSignupFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicianSignupFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
