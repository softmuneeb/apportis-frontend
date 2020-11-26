import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFoodSheltersComponent } from './add-food-shelters.component';

describe('AddFoodSheltersComponent', () => {
  let component: AddFoodSheltersComponent;
  let fixture: ComponentFixture<AddFoodSheltersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddFoodSheltersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddFoodSheltersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
