import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddKristineTrimmerComponent } from './add-kristine-trimmer.component';

describe('AddKristineTrimmerComponent', () => {
  let component: AddKristineTrimmerComponent;
  let fixture: ComponentFixture<AddKristineTrimmerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddKristineTrimmerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddKristineTrimmerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
