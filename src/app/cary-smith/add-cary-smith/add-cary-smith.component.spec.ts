import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCarySmithComponent } from './add-cary-smith.component';

describe('AddCarySmithComponent', () => {
  let component: AddCarySmithComponent;
  let fixture: ComponentFixture<AddCarySmithComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddCarySmithComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCarySmithComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
