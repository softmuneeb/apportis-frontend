import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseManagementVideoCollapseComponent } from './case-management-video-collapse.component';

describe('CaseManagementVideoCollapseComponent', () => {
  let component: CaseManagementVideoCollapseComponent;
  let fixture: ComponentFixture<CaseManagementVideoCollapseComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CaseManagementVideoCollapseComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CaseManagementVideoCollapseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
