import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmptyClinicsMsgPopoupComponent } from './empty-clinics-msg-popoup.component';

describe('EmptyClinicsMsgPopoupComponent', () => {
  let component: EmptyClinicsMsgPopoupComponent;
  let fixture: ComponentFixture<EmptyClinicsMsgPopoupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmptyClinicsMsgPopoupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmptyClinicsMsgPopoupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
