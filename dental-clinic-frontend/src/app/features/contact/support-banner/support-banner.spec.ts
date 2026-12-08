import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportBanner } from './support-banner';

describe('SupportBanner', () => {
  let component: SupportBanner;
  let fixture: ComponentFixture<SupportBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(SupportBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
