import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGeneralQuestionComponent } from './add-general-question.component';

describe('AddGeneralQuestionComponent', () => {
  let component: AddGeneralQuestionComponent;
  let fixture: ComponentFixture<AddGeneralQuestionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddGeneralQuestionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddGeneralQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
