import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CovidTrackingDetailsListComponent } from './covid-tracking-details-list.component';

describe('CovidTrackingDetailsListComponent', () => {
  let component: CovidTrackingDetailsListComponent;
  let fixture: ComponentFixture<CovidTrackingDetailsListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CovidTrackingDetailsListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CovidTrackingDetailsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
