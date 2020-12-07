import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCovidTrackingOrgInfoComponent } from './add-covid-tracking-org-info.component';

describe('AddCovidTrackingOrgInfoComponent', () => {
  let component: AddCovidTrackingOrgInfoComponent;
  let fixture: ComponentFixture<AddCovidTrackingOrgInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddCovidTrackingOrgInfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCovidTrackingOrgInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
