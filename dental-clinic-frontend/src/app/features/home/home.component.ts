import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroBanner } from './hero-banner/hero-banner';
import { ServicesSectionComponent } from './services/services';
import { About } from './about/about';
import { Testimonials } from './testimonials/testimonials';
import { Header } from '../../shared/header/header';
import { Footer } from "../footer/footer";
import { WhyChooseUs } from './why-choose-us/why-choose-us';
import { PremiumDentalTreatmentsComponent } from './premium-dental-treatments/premium-dental-treatments';
import { MobileHero } from './mobile-hero/mobile-hero';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroBanner,
    ServicesSectionComponent,
    About,
    Testimonials,
    PremiumDentalTreatmentsComponent,
    WhyChooseUs,
    
    MobileHero
],  
  templateUrl: './home.component.html',
  styleUrl:'./home.component.scss'
})
export class HomeComponent {

}