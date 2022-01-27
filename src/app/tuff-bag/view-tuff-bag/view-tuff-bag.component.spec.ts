import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTuffBagComponent } from './view-tuff-bag.component';

describe('ViewTuffBagComponent', () => {
  let component: ViewTuffBagComponent;
  let fixture: ComponentFixture<ViewTuffBagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewTuffBagComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewTuffBagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
