import { Component, CUSTOM_ELEMENTS_SCHEMA, AfterViewInit, ElementRef, ViewChild, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { register } from 'swiper/element/bundle';
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { RouterModule } from '@angular/router';

// GSAP is optional – if installed, it will be used
declare const gsap: any;

register();

@Component({
  selector: 'app-hero-banner',
  imports: [CommonModule,RouterModule],
  templateUrl: './hero-banner.html',
  styleUrl: './hero-banner.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HeroBanner implements AfterViewInit {
  @ViewChild('swiperRef') swiperRef!: ElementRef;
  @ViewChild('floatingShapes') shapesRef!: ElementRef;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

ngAfterViewInit() {
  if (!isPlatformBrowser(this.platformId)) return;

const swiperEl = this.swiperRef.nativeElement;


Object.assign(swiperEl, {
  slidesPerView: 1,
  direction: 'horizontal',
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  speed: 1000,
});

swiperEl.initialize();
console.log(swiperEl.swiper);

  // Keep your existing animations
  this.animateShapes();
  // this.init3DTilt();
}
  private animateShapes() {
    if (typeof gsap === 'undefined') return;
    const shapes = this.shapesRef?.nativeElement?.querySelectorAll('.float-shape');
    if (!shapes) return;

    shapes.forEach((shape: HTMLElement, i: number) => {
      gsap.to(shape, {
        duration: 6 + i * 0.5,
        y: -20 + i * 5,
        x: 10 + i * 8,
        rotation: 360 * (i % 2 === 0 ? 1 : -1),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.8
      });
    });
  }

  // private init3DTilt() {
  //   const hero = document.querySelector('.hero') as HTMLElement | null;
  //   if (!hero) return;

  //   const handleMouseMove = (e: MouseEvent) => {
  //     const x = (e.clientX / window.innerWidth - 0.5) * 8;
  //     const y = (e.clientY / window.innerHeight - 0.5) * 8;
  //     hero.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
  //     hero.style.transition = 'transform 0.2s ease';
  //   };

  //   const handleMouseLeave = () => {
  //     hero.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  //     hero.style.transition = 'transform 0.6s ease';
  //   };

  //   hero.addEventListener('mousemove', handleMouseMove);
  //   hero.addEventListener('mouseleave', handleMouseLeave);
  // }
}