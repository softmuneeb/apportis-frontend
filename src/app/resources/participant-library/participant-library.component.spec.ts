import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticipantLibraryComponent } from './participant-library.component';

describe('ParticipantLibraryComponent', () => {
  let component: ParticipantLibraryComponent;
  let fixture: ComponentFixture<ParticipantLibraryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ParticipantLibraryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ParticipantLibraryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
