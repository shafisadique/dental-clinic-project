import {
  Component,
  HostListener,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  isScrolled = false;
  mobileMenuOpen = false;
  servicesDropdown = false;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    // Close menu and scroll to top after navigation – only on the client
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.closeMobileMenu();

        if (isPlatformBrowser(this.platformId)) {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        }
      });
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    // Only access window on the client
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = window.scrollY > 40;
    }
  }

  openMobileMenu() {
    this.mobileMenuOpen = true;
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }
  bookYourAppointment(){
    this.router.navigate(['/appointment'])
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
    this.servicesDropdown = false;
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen
      ? this.closeMobileMenu()
      : this.openMobileMenu();
  }

  toggleServicesDropdown() {
    this.servicesDropdown = !this.servicesDropdown;
  }

  onOverlayClick() {
    this.closeMobileMenu();
  }
}