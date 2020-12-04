import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCovidTrackingDetailsComponent } from './add-covid-tracking-details.component';

describe('AddCovidTrackingDetailsComponent', () => {
  let component: AddCovidTrackingDetailsComponent;
  let fixture: ComponentFixture<AddCovidTrackingDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddCovidTrackingDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCovidTrackingDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
