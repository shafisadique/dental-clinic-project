import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentCta } from './appointment-cta';

describe('AppointmentCta', () => {
  let component: AppointmentCta;
  let fixture: ComponentFixture<AppointmentCta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentCta],
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentCta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
