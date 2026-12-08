// layouts/admin-layout/sidebar/sidebar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService, Theme } from '../../../../core/services/theme.service';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule, MatIconModule, MatSlideToggleModule, MatTooltipModule],
  template: `
    <div class="sidebar-premium" [class.collapsed]="isCollapsed">
      <!-- Collapse Toggle Button -->
      <button class="collapse-btn" (click)="toggleCollapse.emit()">
        <mat-icon>{{ isCollapsed ? 'chevron_right' : 'chevron_left' }}</mat-icon>
      </button>

      <!-- Brand -->
      <div class="brand">
        <span class="brand-icon"><img src="assets/logo.png" /> </span>
        <!-- <span class="brand-name" *ngIf="!isCollapsed">EyeCare<span class="brand-dot">®</span></span> -->
      </div>

      <!-- NAVIGATION -->
      <div class="nav-section">
        <div class="section-label" *ngIf="!isCollapsed">NAVIGATION</div>
        <nav>
          <a routerLink="/admin/dashboard" routerLinkActive="active"
             [matTooltip]="isCollapsed ? 'Dashboard' : ''" matTooltipPosition="right">
            <span class="nav-icon">📊</span>
            <span class="nav-text" *ngIf="!isCollapsed">Dashboard</span>
          </a>
          <a routerLink="/admin/services" routerLinkActive="active" 
             [matTooltip]="isCollapsed ? 'Services' : ''" matTooltipPosition="right">
            <span class="nav-icon">📦</span>
            <span class="nav-text" *ngIf="!isCollapsed"> Services</span>
          </a>
          <a routerLink="/admin/bookings" routerLinkActive="active" 
             [matTooltip]="isCollapsed ? 'Bookings' : ''" matTooltipPosition="right">
            <span class="nav-icon">📋</span>
            <span class="nav-text" *ngIf="!isCollapsed">Bookings</span>
          </a>
          <a routerLink="/admin/calendar" routerLinkActive="active"
             [matTooltip]="isCollapsed ? 'Calendar' : ''" matTooltipPosition="right">
            <span class="nav-icon">📅</span>
            <span class="nav-text" *ngIf="!isCollapsed">Calendar</span>
          </a>
          <a routerLink="/admin/availability" routerLinkActive="active"
             [matTooltip]="isCollapsed ? 'Availability' : ''" matTooltipPosition="right">
            <span class="nav-icon">⏰</span>
            <span class="nav-text" *ngIf="!isCollapsed">Availability</span>
          </a>
        </nav>
      </div>

      <!-- APP -->
      <div class="nav-section">
        <div class="section-label" *ngIf="!isCollapsed">APP</div>
        <nav>
          <a routerLink="/admin/settings" routerLinkActive="active"
             [matTooltip]="isCollapsed ? 'Settings' : ''" matTooltipPosition="right">
            <span class="nav-icon">⚙️</span>
            <span class="nav-text" *ngIf="!isCollapsed">Settings</span>
          </a>
          <a (click)="logout()"
             [matTooltip]="isCollapsed ? 'Logout' : ''" matTooltipPosition="right">
            <span class="nav-icon">🚪</span>
            <span class="nav-text" *ngIf="!isCollapsed">Logout</span>
          </a>
        </nav>
      </div>

      <div class="spacer"></div>

      <!-- THEME TOGGLE -->
      <div class="theme-toggle-wrapper" *ngIf="!isCollapsed">
        <div class="theme-toggle-inner">
          <mat-icon class="theme-icon">light_mode</mat-icon>
          <mat-slide-toggle
            [checked]="isDark"
            (change)="toggleTheme()"
            color="primary"
            class="theme-slide"
          ></mat-slide-toggle>
          <mat-icon class="theme-icon">dark_mode</mat-icon>
        </div>
        <!-- <span class="theme-label">{{ isDark ? 'Dark Mode' : 'Light Mode' }}</span> -->
      </div>

      <!-- Footer Stats -->
      

      <!-- Minimal footer when collapsed -->
      <div class="sidebar-footer-mini" *ngIf="isCollapsed">
        <span class="mini-icon">📊</span>
      </div>
    </div>
  `,
styles: [`
  /* ==========================================
     PREMIUM FONT – Inter / Poppins / Manrope
     Choose one and replace below
  ========================================== */
  .sidebar-premium {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 16px 12px;
    background: #ffffff;
    overflow: hidden;
    position: relative;
    transition: padding 0.3s ease;
    border-right: 1px solid #f0f0f0;

    /* Apply premium font */
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  /* For Poppins, use: */
  /* font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif; */

  /* For Manrope, use: */
  /* font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif; */

  .sidebar-premium.collapsed {
    padding: 16px 4px;
  }

  .collapse-btn {
    position: absolute;
    top: 16px;
    right: -6px;
    z-index: 10;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    color: #64748b;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    padding: 0;
  }
  .collapse-btn:hover {
    background: #f1f5f9;
    border-color: #44A1A3;
    color: #44A1A3;
    box-shadow: 0 4px 12px rgba(68,161,163,0.15);
  }
  .collapse-btn mat-icon {
    font-size: 14px;
    width: 14px;
    height: 14px;
    line-height: 14px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 24px;
    transition: all 0.3s;
  }
  .sidebar-premium.collapsed .brand {
    justify-content: center;
    padding: 8px 0 20px;
  }
  .brand-icon { font-size: 28px; }
  .brand-name {
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.3px;
    white-space: nowrap;
  }
  .brand-dot {
    font-size: 12px;
    font-weight: 400;
    color: #94a3b8;
    margin-left: 1px;
  }

  .nav-section { margin-bottom: 16px; }
  .section-label {
    font-size: 10px;
    font-weight: 600;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.8px;  /* More premium spacing */
    padding: 0 8px 6px;
    white-space: nowrap;
    overflow: hidden;
  }

  nav a {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 12px;
    border-radius: 8px;
    color: #475569;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.2s;
    cursor: pointer;
    margin-bottom: 2px;
    white-space: nowrap;
    letter-spacing: -0.15px;
  }

  .sidebar-premium.collapsed nav a {
    justify-content: center;
    padding: 10px 4px;
    gap: 0;
  }

  .sidebar-premium.collapsed .nav-text,
  .sidebar-premium.collapsed .section-label,
  .sidebar-premium.collapsed .theme-toggle-wrapper,
  .sidebar-premium.collapsed .sidebar-footer {
    display: none !important;
  }

  nav a:hover {
    background: #f8fafc;
  }
  nav a.active {
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 600;  /* Premium semi-bold, not too heavy */
  }
  nav a.active .nav-icon { color: #44A1A3; }

  .nav-icon {
    font-size: 18px;
    width: 20px;
    text-align: center;
    flex-shrink: 0;
  }

  .spacer { flex: 1; }

  .theme-toggle-wrapper {
    padding: 12px 8px 8px;
    border-top: 1px solid #f1f5f9;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .theme-toggle-inner {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .theme-icon {
    font-size: 18px;
    justify-content: center;
    margin: auto;
    width: 18px;
    height: 18px;
    color: #94a3b8;
  }
  .theme-slide {
    --mdc-switch-track-width: 36px;
    --mdc-switch-track-height: 18px;
    --mdc-switch-thumb-size: 14px;
  }
  .theme-label {
    font-size: 13px;
    font-weight: 500;
    color: #475569;
    letter-spacing: -0.1px;
  }

  .sidebar-footer {
    padding: 12px 0 0;
    border-top: 1px solid #f1f5f9;
  }
  .usage-stats {
    background: #f8fafc;
    border-radius: 12px;
    padding: 14px;
  }
  .stats-label {
    font-size: 11px;
    font-weight: 500;
    color: #475569;
    margin-bottom: 4px;
    letter-spacing: 0.3px;
  }
  .stats-value {
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.2px;
  }
  .stats-total {
    font-weight: 400;
    color: #94a3b8;
    font-size: 13px;
  }
  .stats-bar {
    width: 100%;
    height: 4px;
    background: #e2e8f0;
    border-radius: 999px;
    margin: 6px 0 10px;
    overflow: hidden;
  }
  .stats-bar-fill {
    height: 100%;
    background: #44A1A3;
    border-radius: 999px;
  }
  .stats-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .learn-link {
    font-size: 11px;
    color: #44A1A3;
    cursor: pointer;
    font-weight: 500;
  }
  .upgrade-btn {
    background: #0f172a;
    color: #fff;
    border: none;
    padding: 3px 10px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
  }
  .upgrade-btn:hover { background: #1e293b; }

  .sidebar-footer-mini {
    padding: 8px 0;
    border-top: 1px solid #f1f5f9;
    text-align: center;
  }
  .mini-icon { font-size: 18px; }

  /* ==========================================
     DARK THEME – Premium Font Weights
  ========================================== */
  :host ::ng-deep {
    body.dark-theme .sidebar-premium {
      background: #030e09 !important;
      border-color: #334155 !important;
    }
    body.dark-theme .sidebar-premium .brand-name {
      color: #f1f5f9 !important;
      font-weight: 600 !important;
    }
    body.dark-theme .sidebar-premium .section-label {
      color: #94a3b8 !important;
      font-weight: 500 !important;
      letter-spacing: 0.8px !important;
    }
    body.dark-theme .sidebar-premium nav a {
      color: #94a3b8 !important;
      font-weight: 450 !important;  /* Lighter, more elegant */
    }
    body.dark-theme .sidebar-premium nav a.active {
      background: rgba(68,161,163,0.12) !important;
      color: #44A1A3 !important;
      font-weight: 600 !important;  /* Premium active state */
    }
    body.dark-theme .sidebar-premium nav a.active .nav-icon {
      color: #44A1A3 !important;
    }
    body.dark-theme .sidebar-premium .stats-label {
      color: #94a3b8 !important;
      font-weight: 450 !important;
    }
    body.dark-theme .sidebar-premium .stats-value {
      color: #f1f5f9 !important;
      font-weight: 600 !important;
    }
    body.dark-theme .sidebar-premium .theme-label {
      color: #94a3b8 !important;
      font-weight: 450 !important;
    }
    body.dark-theme .sidebar-premium .stats-total {
      color: #64748b !important;
    }
    body.dark-theme .sidebar-premium .stats-bar {
      background: #475569 !important;
    }
    body.dark-theme .sidebar-premium .upgrade-btn {
      background: #44A1A3 !important;
    }
    body.dark-theme .sidebar-premium .sidebar-footer {
      border-color: #334155 !important;
    }
    body.dark-theme .sidebar-premium .sidebar-footer-mini {
      border-color: #334155 !important;
    }
    body.dark-theme .sidebar-premium .collapse-btn {
      background: #1e293b !important;
      border-color: #334155 !important;
      color: #94a3b8 !important;
    }
    body.dark-theme .sidebar-premium .collapse-btn:hover {
      background: #334155 !important;
      border-color: #44A1A3 !important;
      color: #44A1A3 !important;
    }
    body.dark-theme .sidebar-premium .theme-toggle-wrapper {
      border-color: #334155 !important;
    }
    body.dark-theme .sidebar-premium .theme-label {
      color: #94a3b8 !important;
    }
    body.dark-theme .sidebar-premium .theme-icon {
      color: #64748b !important;
    }
  }  `]
})
export class SidebarComponent {
  @Input() isCollapsed = false;
  @Output() toggleCollapse = new EventEmitter<void>();

  isDark = false;

  constructor(private themeService: ThemeService) {
    this.themeService.theme$.subscribe((theme: Theme) => {
      this.isDark = theme === 'dark';
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  logout(): void {
    // localStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  }
}