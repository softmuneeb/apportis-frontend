import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFoxReferalComponent } from './add-fox-referal.component';

describe('AddFoxReferalComponent', () => {
  let component: AddFoxReferalComponent;
  let fixture: ComponentFixture<AddFoxReferalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddFoxReferalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddFoxReferalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
