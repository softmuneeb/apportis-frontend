import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SignupCaseQuestionAnswerComponent } from './signup-case-question-answer.component';

describe('SignupCaseQuestionAnswerComponent', () => {
  let component: SignupCaseQuestionAnswerComponent;
  let fixture: ComponentFixture<SignupCaseQuestionAnswerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SignupCaseQuestionAnswerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SignupCaseQuestionAnswerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
