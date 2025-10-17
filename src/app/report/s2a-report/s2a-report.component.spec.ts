import { ComponentFixture, TestBed } from '@angular/core/testing';

import { S2AReportComponent } from './s2a-report.component';

describe('S2AReportComponent', () => {
  let component: S2AReportComponent;
  let fixture: ComponentFixture<S2AReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ S2AReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(S2AReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
