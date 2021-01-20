import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RichtextboxEditorComponent } from './richtextbox-editor.component';

describe('RichtextboxEditorComponent', () => {
  let component: RichtextboxEditorComponent;
  let fixture: ComponentFixture<RichtextboxEditorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RichtextboxEditorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RichtextboxEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
