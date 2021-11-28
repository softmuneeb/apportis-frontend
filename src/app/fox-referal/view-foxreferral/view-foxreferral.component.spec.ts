import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewFoxreferralComponent } from './view-foxreferral.component';

describe('ViewFoxreferralComponent', () => {
  let component: ViewFoxreferralComponent;
  let fixture: ComponentFixture<ViewFoxreferralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewFoxreferralComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewFoxreferralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
