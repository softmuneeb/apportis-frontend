import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewKaylahMundellComponent } from './view-kaylah-mundell.component';

describe('ViewKaylahMundellComponent', () => {
  let component: ViewKaylahMundellComponent;
  let fixture: ComponentFixture<ViewKaylahMundellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewKaylahMundellComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewKaylahMundellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
