// layouts/admin-layout/admin-layout.component.ts
import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="admin-layout">
      <aside class="admin-sidebar" [style.width]="getSidebarWidth()">
        <app-admin-sidebar
          [isCollapsed]="isCollapsed"
          (toggleCollapse)="toggleCollapse()"
        ></app-admin-sidebar>
      </aside>

      <div class="admin-main" [style.marginLeft]="getContentMargin()">
        <app-admin-header></app-admin-header>
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </div>

      <div class="overlay" *ngIf="!isCollapsed && isMobile" (click)="closeSidebar()"></div>
    </div>
  `,
  styles: [`
    .admin-layout {
  height: 100vh;
  overflow: hidden;
}
   .admin-main {
  flex: 1;
  height: 100%;
  overflow: hidden;
}
    .admin-sidebar {
      position: fixed; top: 0; left: 0; height: 100vh; z-index: 100;
      background: #ffffff;
      box-shadow: 4px 0 24px rgba(0,0,0,0.06);
      transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
      will-change: width;
    }
    .admin-sidebar::after {
      content: ''; position: absolute; right: -8px; top: 0; bottom: 0;
      width: 8px;
      background: linear-gradient(to right, rgba(0,0,0,0.04), transparent);
      pointer-events: none;
      opacity: 1;
      transition: opacity 0.3s;
    }
    .admin-sidebar.collapsed::after { opacity: 0.5; }
    .admin-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-top: 60px;
     overflow: hidden;
    }
      .content-area {
        flex: 1;
        padding: 10px;
          height: calc(100vh - 60px);
        // background: #f8fafc;
        overflow: hidden;

        box-sizing: border-box;

        min-height: 0;
      }
    .overlay {
      position: fixed; inset: 0;
      background: rgba(15,23,42,0.4); backdrop-filter: blur(4px);
      z-index: 99; animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

    @media (max-width: 768px) {
      .admin-sidebar {
        box-shadow: 8px 0 40px rgba(0,0,0,0.12);
        border-right: none;
      }
      .admin-sidebar::after { display: none; }
      .admin-main { margin-left: 0 !important; }
      .content-area { padding: 16px; overflow: auto;}
    }

    body.dark-theme .admin-sidebar {
  background: #030e09 !important;
  border-color: #334155 !important;
  box-shadow: 4px 0 32px rgba(0,0,0,0.6) !important;
}
body.dark-theme .admin-main .content-area {
  background: #0f172a !important;
}
body.dark-theme .admin-layout {
  background: #0f172a !important;
}
  `]
})
export class AdminLayoutComponent {
  isCollapsed = false;
  isMobile = false;
  private readonly EXPANDED_WIDTH = 230;
  private readonly COLLAPSED_WIDTH = 80;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreen();
      // const saved = localStorage.getItem('sidebarCollapsed');
      // if (saved !== null) this.isCollapsed = saved === 'true';
    }
  }

  @HostListener('window:resize')
  checkScreen(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile = window.innerWidth < 768;
      if (this.isMobile) this.isCollapsed = true;
    }
  }

  getSidebarWidth(): string {
    if (this.isMobile) return this.isCollapsed ? '0px' : '280px';
    return this.isCollapsed ? `${this.COLLAPSED_WIDTH}px` : `${this.EXPANDED_WIDTH}px`;
  }

  getContentMargin(): string {
    if (this.isMobile) return '0px';
    return this.isCollapsed ? `${this.COLLAPSED_WIDTH}px` : `${this.EXPANDED_WIDTH}px`;
  }

  toggleCollapse(): void {
    this.isCollapsed = !this.isCollapsed;
    // if (isPlatformBrowser(this.platformId)) localStorage.setItem('sidebarCollapsed', String(this.isCollapsed));
  }

  closeSidebar(): void {
    this.isCollapsed = true;
    // if (isPlatformBrowser(this.platformId)) localStorage.setItem('sidebarCollapsed', 'true');
  }
}