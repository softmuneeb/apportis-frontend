import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CovidTrackingOrgInfoComponent } from './covid-tracking-org-info.component';

describe('CovidTrackingOrgInfoComponent', () => {
  let component: CovidTrackingOrgInfoComponent;
  let fixture: ComponentFixture<CovidTrackingOrgInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CovidTrackingOrgInfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CovidTrackingOrgInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
