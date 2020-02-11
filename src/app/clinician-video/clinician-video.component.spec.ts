import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicianVideoComponent } from './clinician-video.component';

describe('ClinicianVideoComponent', () => {
  let component: ClinicianVideoComponent;
  let fixture: ComponentFixture<ClinicianVideoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClinicianVideoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClinicianVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
