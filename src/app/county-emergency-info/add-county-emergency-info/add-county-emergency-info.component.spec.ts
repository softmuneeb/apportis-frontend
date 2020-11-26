import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCountyEmergencyInfoComponent } from './add-county-emergency-info.component';

describe('AddCountyEmergencyInfoComponent', () => {
  let component: AddCountyEmergencyInfoComponent;
  let fixture: ComponentFixture<AddCountyEmergencyInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddCountyEmergencyInfoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCountyEmergencyInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
