import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService, Theme } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule, MatSlideToggleModule, MatIconModule],
  template: `
    <div class="theme-toggle">
      <mat-slide-toggle
        [checked]="isDark"
        (change)="toggleTheme()"
        color="primary"
      >
        <span class="toggle-label">
          <mat-icon>{{ isDark ? 'dark_mode' : 'light_mode' }}</mat-icon>
          {{ isDark ? 'Dark' : 'Light' }}
        </span>
      </mat-slide-toggle>
    </div>
  `,
  styles: [`
    .theme-toggle {
      display: flex;
      align-items: center;
      cursor: pointer;
    }
    .toggle-label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 500;
      font-size: 14px;
    }
    ::ng-deep .mat-mdc-slide-toggle .mdc-label {
      margin: 0 !important;
    }
  `]
})
export class ThemeToggleComponent implements OnInit {
  isDark = false;

  constructor(private themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.theme$.subscribe((theme: Theme) => {
      this.isDark = theme === 'dark';
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}