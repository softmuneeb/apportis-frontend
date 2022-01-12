import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewKristineTrimmerComponent } from './view-kristine-trimmer.component';

describe('ViewKristineTrimmerComponent', () => {
  let component: ViewKristineTrimmerComponent;
  let fixture: ComponentFixture<ViewKristineTrimmerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewKristineTrimmerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewKristineTrimmerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
