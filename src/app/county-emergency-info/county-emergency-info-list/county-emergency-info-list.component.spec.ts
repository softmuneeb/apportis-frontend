import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CountyEmergencyInfoListComponent } from './county-emergency-info-list.component';

describe('CountyEmergencyInfoListComponent', () => {
  let component: CountyEmergencyInfoListComponent;
  let fixture: ComponentFixture<CountyEmergencyInfoListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CountyEmergencyInfoListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CountyEmergencyInfoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
