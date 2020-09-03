import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseManagementVideoComponent } from './case-management-video.component';

describe('CaseManagementVideoComponent', () => {
  let component: CaseManagementVideoComponent;
  let fixture: ComponentFixture<CaseManagementVideoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaseManagementVideoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaseManagementVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
