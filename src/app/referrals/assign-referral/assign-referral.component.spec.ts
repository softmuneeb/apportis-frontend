import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignReferralComponent } from './assign-referral.component';

describe('AssignReferralComponent', () => {
  let component: AssignReferralComponent;
  let fixture: ComponentFixture<AssignReferralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignReferralComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssignReferralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
