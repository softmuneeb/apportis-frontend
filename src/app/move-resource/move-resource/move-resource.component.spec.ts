import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MoveResourceComponent } from './move-resource.component';

describe('MoveResourceComponent', () => {
  let component: MoveResourceComponent;
  let fixture: ComponentFixture<MoveResourceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MoveResourceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MoveResourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
