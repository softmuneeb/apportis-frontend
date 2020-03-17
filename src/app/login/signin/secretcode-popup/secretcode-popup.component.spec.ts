import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SecretcodePopupComponent } from './secretcode-popup.component';

describe('SecretcodePopupComponent', () => {
  let component: SecretcodePopupComponent;
  let fixture: ComponentFixture<SecretcodePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SecretcodePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SecretcodePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
