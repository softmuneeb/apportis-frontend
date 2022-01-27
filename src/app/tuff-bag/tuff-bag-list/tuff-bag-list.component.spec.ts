import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuffBagListComponent } from './tuff-bag-list.component';

describe('TuffBagListComponent', () => {
  let component: TuffBagListComponent;
  let fixture: ComponentFixture<TuffBagListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TuffBagListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TuffBagListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
