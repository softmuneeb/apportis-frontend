import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticipantLibraryAddDocsComponent } from './participant-library-add-docs.component';

describe('ParticipantLibraryAddDocsComponent', () => {
  let component: ParticipantLibraryAddDocsComponent;
  let fixture: ComponentFixture<ParticipantLibraryAddDocsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ParticipantLibraryAddDocsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ParticipantLibraryAddDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
