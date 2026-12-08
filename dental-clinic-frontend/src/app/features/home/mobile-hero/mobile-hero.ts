import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  CUSTOM_ELEMENTS_SCHEMA,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-mobile-hero',
  standalone: true,
  templateUrl: './mobile-hero.html',
  styleUrls: ['./mobile-hero.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MobileHero implements AfterViewInit {


  @ViewChild('mobileSwiper')
  swiperRef!: ElementRef;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    register();

    const swiper = this.swiperRef.nativeElement;

    Object.assign(swiper,{
      slidesPerView:1,
      loop:true,
      autoplay:{
        delay:3000,
      }
    });

    swiper.initialize();
  }
}