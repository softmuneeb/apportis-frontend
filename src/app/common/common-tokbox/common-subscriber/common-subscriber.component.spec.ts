import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonSubscriberComponent } from './common-subscriber.component';

describe('CommonSubscriberComponent', () => {
  let component: CommonSubscriberComponent;
  let fixture: ComponentFixture<CommonSubscriberComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CommonSubscriberComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CommonSubscriberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
