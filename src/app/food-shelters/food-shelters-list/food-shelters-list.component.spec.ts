import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodSheltersListComponent } from './food-shelters-list.component';

describe('FoodSheltersListComponent', () => {
  let component: FoodSheltersListComponent;
  let fixture: ComponentFixture<FoodSheltersListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FoodSheltersListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FoodSheltersListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
