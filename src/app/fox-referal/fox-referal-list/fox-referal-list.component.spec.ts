import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoxReferalListComponent } from './fox-referal-list.component';

describe('FoxReferalListComponent', () => {
  let component: FoxReferalListComponent;
  let fixture: ComponentFixture<FoxReferalListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FoxReferalListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FoxReferalListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
