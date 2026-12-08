import { Component } from '@angular/core';
import { AboutHero } from './about-hero/about-hero';
import { AboutStats } from './about-stats/about-stats';
import { AboutSpecialists } from './about-specialists/about-specialists';
import { AboutMission } from './about-mission/about-mission';
import { AboutMobileBanner } from './about-mobile-banner/about-mobile-banner';

@Component({
  selector: 'app-about',
  imports: [AboutHero, AboutStats,AboutSpecialists,AboutMission,AboutMobileBanner],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
