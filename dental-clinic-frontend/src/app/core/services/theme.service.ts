import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private currentTheme = new BehaviorSubject<Theme>('light');
  theme$ = this.currentTheme.asObservable();
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      const saved = localStorage.getItem('theme') as Theme || 'light';
      this.setTheme(saved);
    }
  }

  get currentThemeValue(): Theme {
    return this.currentTheme.value;
  }

  toggleTheme(): void {
    const next = this.currentTheme.value === 'light' ? 'dark' : 'light';
    this.setTheme(next);
  }

  setTheme(theme: Theme): void {
    this.currentTheme.next(theme);
    if (this.isBrowser) {
      document.body.classList.remove('light-theme', 'dark-theme');
      document.body.classList.add(theme === 'dark' ? 'dark-theme' : 'light-theme');
      localStorage.setItem('theme', theme);
    }
  }
}