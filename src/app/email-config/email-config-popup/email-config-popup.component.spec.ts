import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailConfigPopupComponent } from './email-config-popup.component';

describe('EmailConfigPopupComponent', () => {
  let component: EmailConfigPopupComponent;
  let fixture: ComponentFixture<EmailConfigPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmailConfigPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmailConfigPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
