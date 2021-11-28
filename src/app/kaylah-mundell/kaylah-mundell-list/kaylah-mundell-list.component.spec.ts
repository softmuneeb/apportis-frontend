import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KaylahMundellListComponent } from './kaylah-mundell-list.component';

describe('KaylahMundellListComponent', () => {
  let component: KaylahMundellListComponent;
  let fixture: ComponentFixture<KaylahMundellListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KaylahMundellListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KaylahMundellListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
