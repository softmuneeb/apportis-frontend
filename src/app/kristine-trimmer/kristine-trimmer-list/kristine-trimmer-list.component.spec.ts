import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KristineTrimmerListComponent } from './kristine-trimmer-list.component';

describe('KristineTrimmerListComponent', () => {
  let component: KristineTrimmerListComponent;
  let fixture: ComponentFixture<KristineTrimmerListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KristineTrimmerListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KristineTrimmerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
