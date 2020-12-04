import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditParticipantProfileComponent } from './edit-participant-profile.component';

describe('EditParticipantProfileComponent', () => {
  let component: EditParticipantProfileComponent;
  let fixture: ComponentFixture<EditParticipantProfileComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditParticipantProfileComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditParticipantProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
