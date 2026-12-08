// layouts/admin-layout/header/header.component.ts
import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-admin-header',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, MatFormFieldModule, MatInputModule],
  template: `
    <mat-toolbar class="admin-header">
        
      <span class="spacer"></span>

      <!-- Account Icon -->
      <mat-icon class="profile-icon">account_circle</mat-icon>
    </mat-toolbar>
  `,
  styles: [`
    .admin-header {
  position: fixed;
  top: 0;
  right: 0;

  height: 60px;

  background: #ffffff;
  color: #0f172a;

  border-bottom: 1px solid #f0f0f0;

  padding: 0 24px;

  display: flex;
  align-items: center;

  z-index: 90;

  box-sizing: border-box;
}

    /* ==========================================
       SEARCH WRAPPER – margin from all sides
    ========================================== */
    .search-wrapper {
      margin: 8px 20px;  /* top/bottom 8px, left/right 20px */
      flex: 0 1 360px;
      min-width: 180px;
      display: flex;
      align-items: center;
    }

    /* ==========================================
       SEARCH FIELD – Simple card style
    ========================================== */
    .search-field {
      width: 100%;
      --mdc-outlined-text-field-container-shape: 10px; /* border-radius 10px */
    }

    /* Card shadow and background */
    ::ng-deep .search-field .mdc-text-field--outlined {
      background: #ffffff !important;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
      transition: box-shadow 0.2s ease;
    }

    /* Remove default outline border */
    ::ng-deep .search-field .mdc-text-field--outlined .mdc-notched-outline__leading,
    ::ng-deep .search-field .mdc-text-field--outlined .mdc-notched-outline__notch,
    ::ng-deep .search-field .mdc-text-field--outlined .mdc-notched-outline__trailing {
      border-color: transparent !important;
    }

    .search-icon {
      color: #94a3b8;
      font-size: 20px;
      margin-right: 8px;
    }

    ::ng-deep .search-field .mat-input-element {
      font-size: 14px;
      font-weight: 400;
      color: #0f172a;
    }

    ::ng-deep .search-field .mat-input-element::placeholder {
      color: #94a3b8;
      font-weight: 400;
    }

    .spacer { flex: 1; }

    .profile-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #475569;
      cursor: pointer;
      transition: color 0.2s;
    }
    .profile-icon:hover {
      color: #44A1A3;
    }

    /* ==========================================
       DARK THEME
    ========================================== */
    body.dark-theme .admin-header {
      background: #030e09 !important;
      color: #f1f5f9 !important;
      border: none;
    }

    body.dark-theme ::ng-deep .search-field .mdc-text-field--outlined {
      background: #030e09 !important;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3) !important;
    }

    body.dark-theme ::ng-deep .search-field .mat-input-element {
      color: #f1f5f9 !important;
    }

    body.dark-theme ::ng-deep .search-field .mat-input-element::placeholder {
      color: #64748b !important;
    }

    body.dark-theme .search-icon {
      color: #64748b !important;
    }

    body.dark-theme .profile-icon {
      color: #94a3b8 !important;
    }
    body.dark-theme .profile-icon:hover {
      color: #44A1A3 !important;
    }
  `]
})
export class HeaderComponent {}