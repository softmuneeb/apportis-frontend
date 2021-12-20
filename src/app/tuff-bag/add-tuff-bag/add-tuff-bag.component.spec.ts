import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTuffBagComponent } from './add-tuff-bag.component';

describe('AddTuffBagComponent', () => {
  let component: AddTuffBagComponent;
  let fixture: ComponentFixture<AddTuffBagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddTuffBagComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddTuffBagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
