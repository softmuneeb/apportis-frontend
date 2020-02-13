import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonTokboxViewerComponent } from './common-tokbox-viewer.component';

describe('CommonTokboxViewerComponent', () => {
  let component: CommonTokboxViewerComponent;
  let fixture: ComponentFixture<CommonTokboxViewerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CommonTokboxViewerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CommonTokboxViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
