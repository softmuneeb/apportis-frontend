import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicSpecialDayComponent } from './clinic-special-day.component';

describe('ClinicSpecialDayComponent', () => {
  let component: ClinicSpecialDayComponent;
  let fixture: ComponentFixture<ClinicSpecialDayComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicSpecialDayComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicSpecialDayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
