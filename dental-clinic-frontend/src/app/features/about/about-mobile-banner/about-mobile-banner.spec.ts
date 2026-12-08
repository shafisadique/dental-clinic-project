import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutMobileBanner } from './about-mobile-banner';

describe('AboutMobileBanner', () => {
  let component: AboutMobileBanner;
  let fixture: ComponentFixture<AboutMobileBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutMobileBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutMobileBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
