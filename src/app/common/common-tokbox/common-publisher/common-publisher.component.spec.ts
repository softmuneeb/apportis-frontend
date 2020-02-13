import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonPublisherComponent } from './common-publisher.component';

describe('CommonPublisherComponent', () => {
  let component: CommonPublisherComponent;
  let fixture: ComponentFixture<CommonPublisherComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CommonPublisherComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CommonPublisherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
