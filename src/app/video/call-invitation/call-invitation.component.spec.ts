import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallInvitationComponent } from './call-invitation.component';

describe('CallInvitationComponent', () => {
  let component: CallInvitationComponent;
  let fixture: ComponentFixture<CallInvitationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CallInvitationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CallInvitationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
