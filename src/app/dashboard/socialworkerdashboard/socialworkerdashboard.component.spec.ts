import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialworkerdashboardComponent } from './socialworkerdashboard.component';

describe('SocialworkerdashboardComponent', () => {
  let component: SocialworkerdashboardComponent;
  let fixture: ComponentFixture<SocialworkerdashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SocialworkerdashboardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SocialworkerdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
