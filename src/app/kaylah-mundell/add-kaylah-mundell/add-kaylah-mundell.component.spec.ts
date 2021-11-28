import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddKaylahMundellComponent } from './add-kaylah-mundell.component';

describe('AddKaylahMundellComponent', () => {
  let component: AddKaylahMundellComponent;
  let fixture: ComponentFixture<AddKaylahMundellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddKaylahMundellComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddKaylahMundellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
