import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCarySmithComponent } from './view-cary-smith.component';

describe('ViewCarySmithComponent', () => {
  let component: ViewCarySmithComponent;
  let fixture: ComponentFixture<ViewCarySmithComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewCarySmithComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCarySmithComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
