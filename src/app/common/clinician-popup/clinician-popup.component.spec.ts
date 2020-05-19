import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicianPopupComponent } from './clinician-popup.component';

describe('ClinicianPopupComponent', () => {
  let component: ClinicianPopupComponent;
  let fixture: ComponentFixture<ClinicianPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicianPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicianPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
