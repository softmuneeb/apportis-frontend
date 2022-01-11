import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarySmithListComponent } from './cary-smith-list.component';

describe('CarySmithListComponent', () => {
  let component: CarySmithListComponent;
  let fixture: ComponentFixture<CarySmithListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CarySmithListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CarySmithListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
